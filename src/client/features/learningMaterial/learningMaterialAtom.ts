import { atom } from "@rbxts/charm";
import { LEARNING_TOPICS, getLearningTopicIndex } from "./learningMaterialData";

export interface LearningMaterialState {
	isOpen: boolean;
	selectedIndex: number;
}

export const learningMaterialAtom = atom<LearningMaterialState>({
	isOpen: false,
	selectedIndex: 0,
});

export function openLearningMaterial(topicId?: string): void {
	learningMaterialAtom((prev) => ({
		isOpen: true,
		selectedIndex: topicId !== undefined ? getLearningTopicIndex(topicId) : prev.selectedIndex,
	}));
}

export function closeLearningMaterial(): void {
	learningMaterialAtom((prev) => ({
		...prev,
		isOpen: false,
	}));
}

export function toggleLearningMaterial(): void {
	learningMaterialAtom((prev) => ({
		...prev,
		isOpen: !prev.isOpen,
	}));
}

export function selectLearningTopic(index: number): void {
	const maxIndex = math.max(0, LEARNING_TOPICS.size() - 1);
	learningMaterialAtom((prev) => ({
		...prev,
		selectedIndex: math.clamp(index, 0, maxIndex),
	}));
}

export function nextLearningTopic(): void {
	learningMaterialAtom((prev) => {
		const maxIndex = LEARNING_TOPICS.size() - 1;
		if (prev.selectedIndex < maxIndex) {
			return {
				...prev,
				selectedIndex: prev.selectedIndex + 1,
			};
		}
		return prev;
	});
}

export function prevLearningTopic(): void {
	learningMaterialAtom((prev) => {
		if (prev.selectedIndex > 0) {
			return {
				...prev,
				selectedIndex: prev.selectedIndex - 1,
			};
		}
		return prev;
	});
}
