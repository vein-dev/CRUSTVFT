export type EarthquakePhase = "idle" | "p_wave" | "s_wave" | "coda";

export interface EarthquakePayload {
	id: string;
	epicentrumPosition: Vector3;
	magnitude: number; // 0.1 s.d 1.0 (Skala intensitas/magnitudo vulkanik)
	duration: number; // Durasi total dalam detik
	serverTime: number; // Timestamp detik saat gempa dimulai
	mmiCategory: string; // Kategori deskriptif MMI / vulkanik
}
