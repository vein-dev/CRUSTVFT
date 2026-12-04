import {
	closeLearningMaterial,
	learningMaterialAtom,
	toggleLearningMaterial,
} from "./learningMaterialAtom";

const UserInputService = game.GetService("UserInputService");
const GuiService = game.GetService("GuiService");

/**
 * Menginisialisasi shortcut keyboard/gamepad untuk membuka/menutup Panel Materi
 */
export function initLearningMaterialController(): () => void {
	const inputConn = UserInputService.InputBegan.Connect((input: InputObject, gameProcessed: boolean) => {
		if (gameProcessed) return;
		if (UserInputService.GetFocusedTextBox() !== undefined) return;
		if (GuiService.MenuIsOpen) return;

		if (input.KeyCode === Enum.KeyCode.M) {
			toggleLearningMaterial();
			return;
		}

		const state = learningMaterialAtom();
		if (state.isOpen && (input.KeyCode === Enum.KeyCode.Escape || input.KeyCode === Enum.KeyCode.ButtonB)) {
			closeLearningMaterial();
		}
	});

	return () => {
		inputConn.Disconnect();
	};
}
