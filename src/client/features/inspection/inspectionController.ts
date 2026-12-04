import { closeInspection, DEFAULT_QUESTION, inspectionAtom, openInspection } from "./inspectionAtom";
import { markBoardOpened } from "client/features/npcDialogue/npcDialogueAtom";

const Players = game.GetService("Players");
const Workspace = game.GetService("Workspace");
const ProximityPromptService = game.GetService("ProximityPromptService");
const UserInputService = game.GetService("UserInputService");
const RunService = game.GetService("RunService");

const localPlayer = Players.LocalPlayer;

interface MapConfig {
	modelNames: string[];
	defaultImageId: string;
	title: string;
	question: string;
	sectionLabel: string;
}

const PETA_GUNUNG_API_MATERI =
	"Titik-titik pada peta menunjukkan lokasi gunung api di Indonesia. Perhatikan letaknya: titik-titik tersebut tidak tersebar merata atau acak. Di wilayah Sumatera hingga Jawa, banyak titik tampak membentuk jalur yang memanjang. Di bagian Indonesia lainnya, jalurnya dapat berubah arah dan membentuk susunan yang berbeda.\n\nSusunan objek di suatu wilayah disebut pola spasial. Untuk mengenalinya, amati posisi titik yang berdekatan dan arah deretannya. Jangan menyimpulkan bahwa seluruh gunung api Indonesia berada pada satu garis lurus hanya dari pola yang terlihat di Pulau Sumatera-Jawa.\n\nAmati: Bagian mana pada peta yang menunjukkan deretan gunung api paling jelas?";

const MAP_CONFIGS: MapConfig[] = [
	{
		modelNames: ["PetaGunungApi"],
		defaultImageId: "rbxassetid://104826236618671",
		title: "Peta Persebaran Gunung Api",
		question: PETA_GUNUNG_API_MATERI,
		sectionLabel: "Materi & Pengamatan:",
	},
	{
		modelNames: ["PetaZonaSubduksi", "Frame"],
		defaultImageId: "rbxassetid://114190420441402",
		title: "Peta Zona Subduksi Indonesia",
		question: DEFAULT_QUESTION,
		sectionLabel: "Pertanyaan Pengamatan:",
	},
];

let targetPromptPart: BasePart | undefined;

/**
 * Memastikan ProximityPrompt terpasang pada board part di Workspace untuk setiap model peta
 */
function ensurePrompt(): void {
	for (const cfg of MAP_CONFIGS) {
		let mapModel: Instance | undefined;
		for (const name of cfg.modelNames) {
			const found = Workspace.FindFirstChild(name);
			if (found) {
				mapModel = found;
				break;
			}
		}
		if (!mapModel) continue;

		let boardPart: BasePart | undefined;
		for (const child of mapModel.GetChildren()) {
			if (child.IsA("BasePart") && child.FindFirstChildOfClass("Decal")) {
				boardPart = child;
				break;
			}
		}

		if (!boardPart) {
			const firstPart = mapModel.FindFirstChildWhichIsA("BasePart");
			if (firstPart) boardPart = firstPart;
		}

		if (!boardPart) continue;

		let prompt = boardPart.FindFirstChildOfClass("ProximityPrompt");
		if (!prompt) {
			prompt = new Instance("ProximityPrompt");
			prompt.Name = "InspectPrompt";
			prompt.ActionText = "Lihat Peta";
			prompt.ObjectText = cfg.title;
			prompt.KeyboardKeyCode = Enum.KeyCode.E;
			prompt.GamepadKeyCode = Enum.KeyCode.ButtonX;
			prompt.HoldDuration = 0;
			prompt.MaxActivationDistance = 10;
			prompt.RequiresLineOfSight = false;
			prompt.SetAttribute("ImageId", cfg.defaultImageId);
			prompt.SetAttribute("Title", cfg.title);
			prompt.SetAttribute("Question", cfg.question);
			prompt.SetAttribute("SectionLabel", cfg.sectionLabel);
			prompt.Parent = boardPart;
		} else {
			if (!prompt.GetAttribute("ImageId")) {
				prompt.SetAttribute("ImageId", cfg.defaultImageId);
			}
			if (!prompt.GetAttribute("Title")) {
				prompt.SetAttribute("Title", cfg.title);
			}
			if (!prompt.GetAttribute("Question")) {
				prompt.SetAttribute("Question", cfg.question);
			}
			if (!prompt.GetAttribute("SectionLabel")) {
				prompt.SetAttribute("SectionLabel", cfg.sectionLabel);
			}
		}
	}
}

/**
 * Inisialisasi controller interaksi inspeksi frame/peta
 */
export function initInspectionController(): () => void {
	// Pastikan prompt tersedia
	ensurePrompt();

	let pendingEnsure = false;
	const scheduleEnsure = () => {
		if (pendingEnsure) return;
		pendingEnsure = true;
		task.defer(() => {
			pendingEnsure = false;
			ensurePrompt();
		});
	};

	// Pantau jika model peta atau part di dalamnya baru dimuat / ter-stream
	const addedConn = Workspace.DescendantAdded.Connect((desc: Instance) => {
		const isRelevantModel = MAP_CONFIGS.some((cfg) => cfg.modelNames.includes(desc.Name));
		if (isRelevantModel) {
			scheduleEnsure();
			return;
		}
		const ancModel = desc.FindFirstAncestorOfClass("Model");
		if (ancModel && MAP_CONFIGS.some((cfg) => cfg.modelNames.includes(ancModel.Name))) {
			scheduleEnsure();
		}
	});

	// Trigger listener untuk ProximityPrompt
	const promptConn = ProximityPromptService.PromptTriggered.Connect(
		(prompt: ProximityPrompt, playerWhoTriggered: Player) => {
			if (playerWhoTriggered !== localPlayer) return;

			const isInspectPrompt = prompt.Name === "InspectPrompt" || prompt.GetAttribute("ImageId") !== undefined;
			if (!isInspectPrompt) return;

			if (prompt.Parent && prompt.Parent.IsA("BasePart")) {
				targetPromptPart = prompt.Parent;
			}

			const decal = prompt.Parent?.FindFirstChildOfClass("Decal");
			const imageId =
				(prompt.GetAttribute("ImageId") as string) ||
				(decal && decal.Texture) ||
				"rbxassetid://104826236618671";

			const title = (prompt.GetAttribute("Title") as string) || "Peta Wilayah";
			const question = (prompt.GetAttribute("Question") as string) || DEFAULT_QUESTION;
			const sectionLabel = prompt.GetAttribute("SectionLabel") as string | undefined;

			openInspection(imageId, title, question, sectionLabel);

			// Catat bahwa papan peta telah dibuka untuk evaluasi materi dengan NPC
			let boardId = title;
			if (prompt.Parent) {
				const parentModel = prompt.Parent.FindFirstAncestorOfClass("Model");
				if (parentModel) {
					boardId = parentModel.Name;
				}
			}
			markBoardOpened(boardId);
		},
	);

	// Input handler untuk tombol Escape atau ButtonB (Gamepad)
	const inputConn = UserInputService.InputBegan.Connect((input: InputObject, gameProcessed: boolean) => {
		if (gameProcessed) return;

		const state = inspectionAtom();
		if (!state.isOpen) return;

		if (input.KeyCode === Enum.KeyCode.Escape || input.KeyCode === Enum.KeyCode.ButtonB) {
			closeInspection();
		}
	});

	// Jarak pemain: jika pemain berjalan menjauhi frame (> 18 studs) saat pop-up terbuka, tutup otomatis
	let lastCheck = 0;
	const heartbeatConn = RunService.Heartbeat.Connect(() => {
		const state = inspectionAtom();
		if (!state.isOpen || !targetPromptPart) return;

		const now = os.clock();
		if (now - lastCheck < 0.25) return;
		lastCheck = now;

		const character = localPlayer.Character;
		const rootPart = character?.FindFirstChild("HumanoidRootPart") as BasePart | undefined;
		if (!rootPart) return;

		const distance = rootPart.Position.sub(targetPromptPart.Position).Magnitude;
		if (distance > 18) {
			closeInspection();
		}
	});

	return () => {
		addedConn.Disconnect();
		promptConn.Disconnect();
		inputConn.Disconnect();
		heartbeatConn.Disconnect();
	};
}
