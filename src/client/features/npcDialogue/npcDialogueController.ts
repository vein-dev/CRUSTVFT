import { closeNpcDialogue, npcDialogueAtom, openNpcDialogue } from "./npcDialogueAtom";
import { getNpcDialogue } from "./npcDialogueData";

const Players = game.GetService("Players");
const Workspace = game.GetService("Workspace");
const ProximityPromptService = game.GetService("ProximityPromptService");
const UserInputService = game.GetService("UserInputService");
const RunService = game.GetService("RunService");

const localPlayer = Players.LocalPlayer;

let farmerPromptPart: BasePart | undefined;
const clickDetectorConns = new Map<ClickDetector, RBXScriptConnection>();

function isTargetNpc(model: Instance): model is Model {
	if (!model.IsA("Model")) return false;
	const name = model.Name;
	const lower = name.lower();
	return (
		name === "ProfGaiaAgro4" ||
		name === "ProfGaiaAgro3" ||
		name === "ProfGaiaAgro2" ||
		name === "Prof GaiaAgro1" ||
		name === "Prof Gaia" ||
		name === "Dr. Gaia" ||
		name === "MRGeoNPC" ||
		name === "Farmer" ||
		lower.find("gaia")[0] !== undefined ||
		model.GetAttribute("IsFarmerNpc") === true ||
		(model.Parent !== undefined && model.Parent.Name === "NPC" && model.FindFirstChildOfClass("Humanoid") !== undefined)
	);
}

/**
 * Mengidentifikasi papan Sign materi di zona Agro-Vulkanik berdasarkan teks SurfaceGui
 */
function resolveSignDialogueId(signModel: Model): { npcId: string; objectText: string } | undefined {
	if (signModel.Name !== "Sign") return undefined;

	for (const desc of signModel.GetDescendants()) {
		if (desc.IsA("TextLabel")) {
			const lower = desc.Text.lower();
			if (lower.find("perkebunan")[0] !== undefined || lower.find("kebun")[0] !== undefined) {
				return { npcId: "ProfGaiaAgro2", objectText: "Perkebunan & Tanah Andosol" };
			}
			if (lower.find("endapan")[0] !== undefined || lower.find("abu")[0] !== undefined) {
				return { npcId: "ProfGaiaAgro3", objectText: "Endapan Abu Vulkanik" };
			}
			if (lower.find("mata air panas")[0] !== undefined || lower.find("panas bumi")[0] !== undefined) {
				return { npcId: "ProfGaiaAgro4", objectText: "Mata Air Panas" };
			}
		}
	}
	return undefined;
}

/**
 * Memastikan ProximityPrompt terpasang pada papan Sign materi Agro-Vulkanik
 */
function setupSignPrompt(signModel: Model): void {
	const signInfo = resolveSignDialogueId(signModel);
	if (!signInfo) return;

	let targetPart = signModel.FindFirstChild("Text") as BasePart | undefined;
	if (!targetPart) {
		targetPart = signModel.FindFirstChildWhichIsA("BasePart");
	}
	if (!targetPart) return;

	let prompt = targetPart.FindFirstChild("AgroSignMaterialPrompt") as ProximityPrompt | undefined;
	if (!prompt) {
		prompt = targetPart.FindFirstChildOfClass("ProximityPrompt");
	}

	if (!prompt) {
		prompt = new Instance("ProximityPrompt");
		prompt.Name = "AgroSignMaterialPrompt";
		prompt.Parent = targetPart;
	}

	prompt.ActionText = "Baca Materi";
	prompt.ObjectText = signInfo.objectText;
	prompt.KeyboardKeyCode = Enum.KeyCode.E;
	prompt.GamepadKeyCode = Enum.KeyCode.ButtonX;
	prompt.HoldDuration = 0;
	prompt.MaxActivationDistance = 14;
	prompt.RequiresLineOfSight = false;
	prompt.SetAttribute("IsFarmerNpc", true);
	prompt.SetAttribute("NpcId", signInfo.npcId);
}

/**
 * Memastikan ProximityPrompt & ClickDetector terpasang pada model NPC di Workspace
 */
function setupNpcPrompt(npc: Model): void {
	let targetPart = npc.PrimaryPart;
	if (!targetPart) {
		targetPart = npc.FindFirstChild("HumanoidRootPart") as BasePart | undefined;
	}
	if (!targetPart) {
		targetPart = npc.FindFirstChild("Torso") as BasePart | undefined;
	}
	if (!targetPart) {
		targetPart = npc.FindFirstChild("Head") as BasePart | undefined;
	}
	if (!targetPart) {
		targetPart = npc.FindFirstChildWhichIsA("BasePart");
	}

	if (!targetPart) return;

	let prompt: ProximityPrompt | undefined;
	for (const desc of npc.GetDescendants()) {
		if (desc.IsA("ProximityPrompt")) {
			prompt = desc;
			if (desc.Parent && desc.Parent.IsA("BasePart")) {
				targetPart = desc.Parent;
			}
			break;
		}
	}

	const existingNpcId = prompt?.GetAttribute("NpcId") as string | undefined;
	const npcId = existingNpcId ?? npc.Name;
	const dialogData = getNpcDialogue(npcId);
	const displayLabel = npc.Name === "Dr. Gaia" ? "Dr. Gaia" : dialogData.speakerName;

	// Update DisplayName humanoid agar tampak rapi di atas kepala NPC
	const humanoid = npc.FindFirstChildOfClass("Humanoid");
	if (humanoid) {
		humanoid.DisplayName = displayLabel;
		humanoid.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.Viewer;
	}

	if (!prompt) {
		prompt = new Instance("ProximityPrompt");
		prompt.Name = "FarmerTalkPrompt";
		prompt.Parent = targetPart;
	}

	prompt.ActionText = "Bicara";
	prompt.ObjectText = displayLabel;
	prompt.KeyboardKeyCode = Enum.KeyCode.E;
	prompt.GamepadKeyCode = Enum.KeyCode.ButtonX;
	prompt.HoldDuration = 0;
	prompt.MaxActivationDistance = 14;
	prompt.RequiresLineOfSight = false;
	prompt.SetAttribute("IsFarmerNpc", true);
	prompt.SetAttribute("NpcId", npcId);

	// Sambungkan juga ClickDetector bila sudah ada pada model NPC (mis. DrGaiaClickDetector)
	for (const desc of npc.GetDescendants()) {
		if (desc.IsA("ClickDetector") && !clickDetectorConns.has(desc)) {
			const conn = desc.MouseClick.Connect((playerWhoClicked: Player) => {
				if (playerWhoClicked !== localPlayer) return;
				farmerPromptPart = targetPart;
				openNpcDialogue(npcId);
			});
			clickDetectorConns.set(desc, conn);
		}
	}
}

function ensureAllNpcPrompts(): void {
	// Periksa dalam folder Workspace.NPC jika ada
	const npcFolder = Workspace.FindFirstChild("NPC");
	if (npcFolder) {
		for (const child of npcFolder.GetChildren()) {
			if (isTargetNpc(child)) {
				setupNpcPrompt(child);
			}
		}
	}

	// Periksa juga langsung di Workspace (NPC dan papan Sign materi Agro)
	for (const child of Workspace.GetChildren()) {
		if (isTargetNpc(child)) {
			setupNpcPrompt(child);
		} else if (child.IsA("Model") && child.Name === "Sign") {
			setupSignPrompt(child);
		}
	}
}

/**
 * Inisialisasi controller interaksi NPC & papan materi Agro
 */
export function initNpcDialogueController(): () => void {
	// Pasang prompt jika model sudah ada di Workspace
	ensureAllNpcPrompts();

	let pendingEnsure = false;
	const scheduleEnsure = () => {
		if (pendingEnsure) return;
		pendingEnsure = true;
		task.defer(() => {
			pendingEnsure = false;
			ensureAllNpcPrompts();
		});
	};

	// Pantau jika model NPC / Sign / part di dalamnya baru ter-stream ke Workspace
	const addedConn = Workspace.DescendantAdded.Connect((child: Instance) => {
		if (isTargetNpc(child)) {
			scheduleEnsure();
			return;
		}
		const ancestorModel = child.FindFirstAncestorOfClass("Model");
		if (ancestorModel && (ancestorModel.Name === "Sign" || isTargetNpc(ancestorModel))) {
			scheduleEnsure();
		}
	});

	// Listener ketika ProximityPrompt dipicu
	const promptConn = ProximityPromptService.PromptTriggered.Connect(
		(prompt: ProximityPrompt, playerWhoTriggered: Player) => {
			if (playerWhoTriggered !== localPlayer) return;

			const parentPart = prompt.Parent;
			if (!parentPart || !parentPart.IsA("BasePart")) return;

			const parentModel = parentPart.FindFirstAncestorOfClass("Model");
			const isDialoguePrompt =
				prompt.Name === "FarmerTalkPrompt" ||
				prompt.Name === "DrGaiaDialoguePrompt" ||
				prompt.Name === "AgroSignMaterialPrompt" ||
				prompt.GetAttribute("IsFarmerNpc") === true ||
				(parentModel !== undefined && isTargetNpc(parentModel));

			if (!isDialoguePrompt) return;

			farmerPromptPart = parentPart;

			const npcId =
				(prompt.GetAttribute("NpcId") as string | undefined) ??
				(parentModel ? parentModel.Name : "ProfGaiaAgro1");
			openNpcDialogue(npcId);
		},
	);

	// Listener input Escape / ButtonB gamepad untuk menutup dialog
	const inputConn = UserInputService.InputBegan.Connect((input: InputObject, gameProcessed: boolean) => {
		if (gameProcessed) return;

		const state = npcDialogueAtom();
		if (!state.isOpen) return;

		if (input.KeyCode === Enum.KeyCode.Escape || input.KeyCode === Enum.KeyCode.ButtonB) {
			closeNpcDialogue();
		}
	});

	// Auto-close jika karakter berjalan menjauhi NPC (> 20 studs)
	let lastCheck = 0;
	const heartbeatConn = RunService.Heartbeat.Connect(() => {
		const state = npcDialogueAtom();
		if (!state.isOpen || !farmerPromptPart) return;

		const now = os.clock();
		if (now - lastCheck < 0.25) return;
		lastCheck = now;

		const character = localPlayer.Character;
		const rootPart = character?.FindFirstChild("HumanoidRootPart") as BasePart | undefined;
		if (!rootPart) return;

		const distance = rootPart.Position.sub(farmerPromptPart.Position).Magnitude;
		if (distance > 20) {
			closeNpcDialogue();
		}
	});

	return () => {
		addedConn.Disconnect();
		promptConn.Disconnect();
		inputConn.Disconnect();
		heartbeatConn.Disconnect();
		for (const [, conn] of clickDetectorConns) {
			conn.Disconnect();
		}
		clickDetectorConns.clear();
	};
}
