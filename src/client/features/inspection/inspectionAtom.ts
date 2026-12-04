import { atom } from "@rbxts/charm";

export interface InspectionData {
	isOpen: boolean;
	imageId: string;
	title: string;
	question?: string;
	sectionLabel?: string;
}

export const DEFAULT_QUESTION =
	"Amati Peta persebaran gunung api berikut. Bagaimana pola persebaran gunung api di Indonesia? Jelaskan dua bukti dari posisi titik-titik pada peta yang mendukung jawabanmu. Apakah pola yang kamu temukan dapat digunakan untuk menyatakan bahwa seluruh gunung api di Indonesia tersusun dalam satu garis lurus? Jelaskan";

export const inspectionAtom = atom<InspectionData>({
	isOpen: false,
	imageId: "",
	title: "Peta Zona Subduksi Indonesia",
	question: DEFAULT_QUESTION,
	sectionLabel: "Pertanyaan Pengamatan:",
});

export function openInspection(
	imageId: string,
	title = "Peta Zona Subduksi Indonesia",
	question = DEFAULT_QUESTION,
	sectionLabel?: string,
): void {
	inspectionAtom({
		isOpen: true,
		imageId,
		title,
		question,
		sectionLabel,
	});
}

export function closeInspection(): void {
	inspectionAtom((prev) => ({
		...prev,
		isOpen: false,
	}));
}
