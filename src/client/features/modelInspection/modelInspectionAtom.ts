import { atom } from "@rbxts/charm";

export interface ModelInspectionData {
	isOpen: boolean;
	targetModel?: Model;
	title: string;
	description?: string;
}

export const modelInspectionAtom = atom<ModelInspectionData>({
	isOpen: false,
	targetModel: undefined,
	title: "Stratovolcano (Gunung Api Strato)",
	description:
		"Stratovolcano merupakan gunung api komposit berbentuk kerucut curam yang tersusun atas perlapisan lava padat, tefra, dan abu vulkanik.",
});

export function openModelInspection(model: Model, title?: string, description?: string): void {
	modelInspectionAtom({
		isOpen: true,
		targetModel: model,
		title: title ?? model.Name,
		description,
	});
}

export function closeModelInspection(): void {
	modelInspectionAtom((prev) => ({
		...prev,
		isOpen: false,
		targetModel: undefined,
	}));
}
