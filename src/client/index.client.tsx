import React from "@rbxts/react";
import { createRoot } from "@rbxts/react-roblox";
import { initAdminFlyController } from "./features/adminFly/adminFlyController";
import { AdminFlyHud } from "./features/adminFly/ui/AdminFlyHud";
import { initEarthquakeController } from "./features/earthquake/earthquakeController";
import { EarthquakeSeismograph } from "./features/earthquake/ui/EarthquakeSeismograph";
import { initInspectionController } from "./features/inspection/inspectionController";
import { ImageModal } from "./features/inspection/ui/ImageModal";
import { initLearningMaterialController } from "./features/learningMaterial/learningMaterialController";
import { LearningMaterialHudButton } from "./features/learningMaterial/ui/LearningMaterialHudButton";
import { LearningMaterialModal } from "./features/learningMaterial/ui/LearningMaterialModal";
import { initModelInspectionController } from "./features/modelInspection/modelInspectionController";
import { ModelViewerModal } from "./features/modelInspection/ui/ModelViewerModal";
import { initNpcDialogueController } from "./features/npcDialogue/npcDialogueController";
import { NpcDialogueModal } from "./features/npcDialogue/ui/NpcDialogueModal";

const Players = game.GetService("Players");
const player = Players.LocalPlayer;
const playerGui = player.WaitForChild("PlayerGui") as PlayerGui;
const root = createRoot(playerGui);

function App() {
	return (
		<React.Fragment>
			<ImageModal />
			<ModelViewerModal />
			<NpcDialogueModal />
			<AdminFlyHud />
			<EarthquakeSeismograph />
			<LearningMaterialHudButton />
			<LearningMaterialModal />
		</React.Fragment>
	);
}

initInspectionController();
initModelInspectionController();
initNpcDialogueController();
initAdminFlyController();
initEarthquakeController();
initLearningMaterialController();
root.render(<App />);
print("[CRUST-Client] Initialized successfully with volcanic earthquake simulation");
