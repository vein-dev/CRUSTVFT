import { atom } from "@rbxts/charm";
import { EarthquakePhase } from "shared/features/earthquake/earthquakeTypes";

export interface EarthquakeState {
	isActive: boolean;
	phase: EarthquakePhase;
	magnitude: number;
	currentIntensity: number; // 0.0 to 1.0 (magnitudo * atenuasi jarak * amplop gelombang)
	distanceToEpicentrum: number; // studs
	mmiCategory: string;
	waveSample: number; // Sample simpangan gelombang seismik (-1.0 s.d 1.0)
	reducedMotion: boolean; // Pengaturan aksesibilitas getaran kamera
}

export const earthquakeAtom = atom<EarthquakeState>({
	isActive: false,
	phase: "idle",
	magnitude: 0,
	currentIntensity: 0,
	distanceToEpicentrum: 0,
	mmiCategory: "Kondisi Seismik Tenang",
	waveSample: 0,
	reducedMotion: false,
});

/**
 * Mengatur state ketika gempa mulai terjadi
 */
export function setEarthquakeActive(
	magnitude: number,
	mmiCategory: string,
	distance: number,
): void {
	earthquakeAtom((prev) => ({
		...prev,
		isActive: true,
		phase: "p_wave",
		magnitude,
		mmiCategory,
		distanceToEpicentrum: distance,
	}));
}

/**
 * Memperbarui intensitas, fase, dan sample gelombang realtime
 */
export function updateEarthquakeIntensity(
	intensity: number,
	phase: EarthquakePhase,
	distance: number,
	waveSample: number,
): void {
	earthquakeAtom((prev) => ({
		...prev,
		currentIntensity: intensity,
		phase,
		distanceToEpicentrum: distance,
		waveSample,
	}));
}

/**
 * Mengatur state ketika gempa selesai
 */
export function setEarthquakeInactive(): void {
	earthquakeAtom((prev) => ({
		...prev,
		isActive: false,
		phase: "idle",
		currentIntensity: 0,
		waveSample: 0,
		mmiCategory: "Kondisi Seismik Tenang",
	}));
}

/**
 * Toggle pengaturan reduced motion
 */
export function toggleReducedMotion(): void {
	earthquakeAtom((prev) => ({
		...prev,
		reducedMotion: !prev.reducedMotion,
	}));
}
