import { closeModelInspection, modelInspectionAtom, openModelInspection } from "./modelInspectionAtom";

const Players = game.GetService("Players");
const Workspace = game.GetService("Workspace");
const ProximityPromptService = game.GetService("ProximityPromptService");
const UserInputService = game.GetService("UserInputService");

const localPlayer = Players.LocalPlayer;

const DEFAULT_DESC =
	"Model 3D formasi gunung api untuk diamati secara visual dari berbagai sudut pandang.";

interface VolcanoConfig {
	modelNames: string[];
	objectText: string;
	title: string;
	description: string;
}

const VOLCANO_CONTAINERS = ["ModelGunung", "VolcanoModel"];

const VOLCANO_CONFIGS: VolcanoConfig[] = [
	{
		modelNames: ["Strato", "StaratoVolcano", "Stratovolcano"],
		objectText: "Stratovolcano",
		title: "Stratovolcano (Gunung Api Strato)",
		description:
			"Stratovolcano merupakan gunung api komposit berbentuk kerucut curam yang tersusun atas perlapisan lava padat, tefra, dan abu vulkanik. Erupsinya cenderung bersifat eksplosif akibat magma kental berkadar silika tinggi.",
	},
	{
		modelNames: ["Shield", "ShieldVolcano"],
		objectText: "Shield Volcano",
		title: "Shield Volcano (Gunung Api Perisai)",
		description:
			"Gunung api perisai memiliki lereng yang sangat landai menyerupai perisai pejuang yang tergeletak di tanah. Terbentuk dari aliran lava basal yang sangat encer (viskositas rendah) sehingga dapat mengalir jauh sebelum membeku, umumnya menghasilkan erupsi efusif (lelehan).",
	},
	{
		modelNames: ["Maar", "MaarVolcano"],
		objectText: "Maar Volcano",
		title: "Maar Volcano (Gunung Api Maar)",
		description:
			"Gunung api maar terbentuk dari letusan freatomagmatik eksplosif akibat kontak langsung antara magma naik dengan air tanah. Letusan ini menghasilkan kawah melingkar berbentuk corong datar yang sering kali terisi air menjadi danau kawah dan dikelilingi tanggul tefra rendah.",
	},
];

/**
 * Memastikan ProximityPrompt terpasang pada seluruh model gunung api di Workspace.ModelGunung / VolcanoModel
 */
function ensurePrompt(): void {
	for (const containerName of VOLCANO_CONTAINERS) {
		const vm = Workspace.FindFirstChild(containerName);
		if (!vm) continue;

		for (const config of VOLCANO_CONFIGS) {
			let model: Model | undefined;
			for (const candidateName of config.modelNames) {
				const found = vm.FindFirstChild(candidateName);
				if (found && found.IsA("Model")) {
					model = found;
					break;
				}
			}
			if (!model) continue;

			let basePart = model.PrimaryPart;
			if (!basePart) {
				for (const d of model.GetDescendants()) {
					if (d.IsA("BasePart")) {
						basePart = d;
						if (d.Name === "Object_0") break;
					}
				}
				if (basePart) {
					model.PrimaryPart = basePart;
				}
			}

			if (!basePart) continue;

			let prompt: ProximityPrompt | undefined;
			for (const d of model.GetDescendants()) {
				if (d.IsA("ProximityPrompt")) {
					prompt = d;
					break;
				}
			}

			const targetPath = `Workspace.${containerName}.${model.Name}`;

			if (!prompt) {
				prompt = new Instance("ProximityPrompt");
				prompt.Name = "ModelInspectPrompt";
				prompt.ActionText = "Amati Model 3D";
				prompt.ObjectText = config.objectText;
				prompt.KeyboardKeyCode = Enum.KeyCode.E;
				prompt.GamepadKeyCode = Enum.KeyCode.ButtonX;
				prompt.HoldDuration = 0;
				prompt.MaxActivationDistance = 9;
				prompt.RequiresLineOfSight = false;
				prompt.SetAttribute("TargetModelPath", targetPath);
				prompt.SetAttribute("ModelTitle", config.title);
				prompt.SetAttribute("Description", config.description);
				prompt.Parent = basePart;
			} else {
				if (!prompt.GetAttribute("TargetModelPath")) {
					prompt.SetAttribute("TargetModelPath", targetPath);
				}
				if (!prompt.GetAttribute("ModelTitle")) {
					prompt.SetAttribute("ModelTitle", config.title);
				}
				if (!prompt.GetAttribute("Description")) {
					prompt.SetAttribute("Description", config.description);
				}
			}
		}
	}
}

/**
 * Inisialisasi controller inspeksi model 3D
 */
export function initModelInspectionController(): () => void {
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

	const addedConn = Workspace.DescendantAdded.Connect((desc: Instance) => {
		if (VOLCANO_CONTAINERS.includes(desc.Name)) {
			scheduleEnsure();
			return;
		}
		if (desc.IsA("BasePart") || desc.IsA("Model")) {
			for (const containerName of VOLCANO_CONTAINERS) {
				const container = Workspace.FindFirstChild(containerName);
				if (container && desc.IsDescendantOf(container)) {
					scheduleEnsure();
					break;
				}
			}
		}
	});

	const promptConn = ProximityPromptService.PromptTriggered.Connect(
		(prompt: ProximityPrompt, playerWhoTriggered: Player) => {
			if (playerWhoTriggered !== localPlayer) return;

			const isModelPrompt =
				prompt.Name === "ModelInspectPrompt" || prompt.GetAttribute("TargetModelPath") !== undefined;
			if (!isModelPrompt) return;

			let targetModel: Model | undefined;
			const path = prompt.GetAttribute("TargetModelPath") as string | undefined;
			if (path) {
				const parts = path.split(".");
				let current: Instance | undefined = Workspace;
				const startIndex = parts[0] === "Workspace" || parts[0] === "workspace" ? 1 : 0;
				for (let i = startIndex; i < parts.size(); i++) {
					if (current) current = current.FindFirstChild(parts[i]);
				}
				if (current && current.IsA("Model")) {
					targetModel = current;
				}
			}

			if (!targetModel) {
				let anc: Instance | undefined = prompt.Parent;
				while (
					anc &&
					anc.Parent &&
					anc.Parent !== Workspace &&
					!VOLCANO_CONTAINERS.includes(anc.Parent.Name)
				) {
					anc = anc.Parent;
				}
				if (anc && anc.IsA("Model")) {
					targetModel = anc;
				} else {
					targetModel = prompt.FindFirstAncestorOfClass("Model");
				}
			}

			if (targetModel) {
				const title =
					(prompt.GetAttribute("ModelTitle") as string) ||
					(prompt.ObjectText !== "" ? prompt.ObjectText : targetModel.Name);
				const desc = (prompt.GetAttribute("Description") as string) || DEFAULT_DESC;

				openModelInspection(targetModel, title, desc);
			}
		},
	);

	const inputConn = UserInputService.InputBegan.Connect((input: InputObject, gameProcessed: boolean) => {
		if (gameProcessed) return;

		const state = modelInspectionAtom();
		if (!state.isOpen) return;

		if (input.KeyCode === Enum.KeyCode.Escape || input.KeyCode === Enum.KeyCode.ButtonB) {
			closeModelInspection();
		}
	});

	return () => {
		addedConn.Disconnect();
		promptConn.Disconnect();
		inputConn.Disconnect();
	};
}
