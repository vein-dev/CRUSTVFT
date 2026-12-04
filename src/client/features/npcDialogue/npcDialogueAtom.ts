import { atom } from "@rbxts/charm";
import { getNpcDialogue } from "./npcDialogueData";

export type DialogueViewMode = "step" | "full";

export interface NpcDialogueState {
	isOpen: boolean;
	currentStep: number;
	viewMode: DialogueViewMode;
	openedBoards: string[];
	activeNpcId: string;
}

export const npcDialogueAtom = atom<NpcDialogueState>({
	isOpen: false,
	currentStep: 0,
	viewMode: "step",
	openedBoards: [],
	activeNpcId: "ProfGaiaAgro1",
});

/**
 * Membuka dialog NPC
 */
export function openNpcDialogue(npcId?: string): void {
	npcDialogueAtom((prev) => ({
		...prev,
		isOpen: true,
		currentStep: 0,
		viewMode: "step",
		activeNpcId: npcId ?? "ProfGaiaAgro1",
	}));
}

/**
 * Menutup dialog NPC
 */
export function closeNpcDialogue(): void {
	npcDialogueAtom((prev) => ({
		...prev,
		isOpen: false,
	}));
}

/**
 * Menandai papan peta telah dibuka (diinspeksi oleh pemain)
 */
export function markBoardOpened(boardName: string): void {
	npcDialogueAtom((prev) => {
		if (prev.openedBoards.includes(boardName)) {
			return prev;
		}
		return {
			...prev,
			openedBoards: [...prev.openedBoards, boardName],
		};
	});
}

/**
 * Beralih ke langkah dialog berikutnya
 */
export function nextDialogueStep(): void {
	npcDialogueAtom((prev) => {
		const currentData = getNpcDialogue(prev.activeNpcId);
		const maxStep = currentData.steps.size() - 1;
		if (prev.currentStep < maxStep) {
			return {
				...prev,
				currentStep: prev.currentStep + 1,
			};
		}
		return prev;
	});
}

/**
 * Beralih ke langkah dialog sebelumnya
 */
export function prevDialogueStep(): void {
	npcDialogueAtom((prev) => {
		if (prev.currentStep > 0) {
			return {
				...prev,
				currentStep: prev.currentStep - 1,
			};
		}
		return prev;
	});
}

/**
 * Berpindah langsung ke langkah dialog tertentu
 */
export function goToStep(stepIndex: number): void {
	npcDialogueAtom((prev) => {
		const currentData = getNpcDialogue(prev.activeNpcId);
		const clamped = math.clamp(stepIndex, 0, currentData.steps.size() - 1);
		return {
			...prev,
			currentStep: clamped,
			viewMode: "step",
		};
	});
}

/**
 * Berganti antara mode dialog per langkah (step) dan teks lengkap (full)
 */
export function toggleViewMode(): void {
	npcDialogueAtom((prev) => ({
		...prev,
		viewMode: prev.viewMode === "step" ? "full" : "step",
	}));
}

/**
 * Mengatur mode dialog secara spesifik
 */
export function setViewMode(mode: DialogueViewMode): void {
	npcDialogueAtom((prev) => ({
		...prev,
		viewMode: mode,
	}));
}
