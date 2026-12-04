import { atom } from "@rbxts/charm";
import { LEARNING_ZONES, findLearningLocation } from "./learningMaterialData";

export interface LearningMaterialState {
	isOpen: boolean;
	selectedZoneIndex: number;
	selectedTopicIndex: number;
}

export const learningMaterialAtom = atom<LearningMaterialState>({
	isOpen: false,
	selectedZoneIndex: 0,
	selectedTopicIndex: 0,
});

export function openLearningMaterial(topicId?: string): void {
	learningMaterialAtom((prev) => {
		if (topicId !== undefined) {
			const loc = findLearningLocation(topicId);
			return {
				isOpen: true,
				selectedZoneIndex: loc.zoneIndex,
				selectedTopicIndex: loc.topicIndex,
			};
		}
		return {
			...prev,
			isOpen: true,
		};
	});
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

export function selectLearningZone(zoneIndex: number): void {
	const maxZone = math.max(0, LEARNING_ZONES.size() - 1);
	learningMaterialAtom((prev) => ({
		...prev,
		selectedZoneIndex: math.clamp(zoneIndex, 0, maxZone),
		selectedTopicIndex: 0,
	}));
}

export function selectLearningTopic(topicIndex: number): void {
	learningMaterialAtom((prev) => {
		const zone = LEARNING_ZONES[prev.selectedZoneIndex] ?? LEARNING_ZONES[0];
		const maxTopic = math.max(0, zone.topics.size() - 1);
		return {
			...prev,
			selectedTopicIndex: math.clamp(topicIndex, 0, maxTopic),
		};
	});
}

export function nextLearningTopic(): void {
	learningMaterialAtom((prev) => {
		const zone = LEARNING_ZONES[prev.selectedZoneIndex] ?? LEARNING_ZONES[0];
		if (prev.selectedTopicIndex < zone.topics.size() - 1) {
			return {
				...prev,
				selectedTopicIndex: prev.selectedTopicIndex + 1,
			};
		}
		if (prev.selectedZoneIndex < LEARNING_ZONES.size() - 1) {
			return {
				...prev,
				selectedZoneIndex: prev.selectedZoneIndex + 1,
				selectedTopicIndex: 0,
			};
		}
		return prev;
	});
}

export function prevLearningTopic(): void {
	learningMaterialAtom((prev) => {
		if (prev.selectedTopicIndex > 0) {
			return {
				...prev,
				selectedTopicIndex: prev.selectedTopicIndex - 1,
			};
		}
		if (prev.selectedZoneIndex > 0) {
			const prevZoneIndex = prev.selectedZoneIndex - 1;
			const prevZone = LEARNING_ZONES[prevZoneIndex];
			return {
				...prev,
				selectedZoneIndex: prevZoneIndex,
				selectedTopicIndex: math.max(0, prevZone.topics.size() - 1),
			};
		}
		return prev;
	});
}
