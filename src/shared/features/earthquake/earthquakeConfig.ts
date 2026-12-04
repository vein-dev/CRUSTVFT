export const EARTHQUAKE_CONFIG = {
	EPICENTRUM_PART_NAME: "Epicentrum",
	DEFAULT_EPICENTRUM_POS: new Vector3(9.82, 870.07, 4550.09),

	// Radius spasial seismik
	CORE_RADIUS: 400, // Studs - Getaran maksimal di zona inti kawah (100% intensitas)
	FAR_RADIUS: 5500, // Studs - Batas terjauh map (spawn ~4200 studs tetap merasakan tremor)
	MIN_DISTANCE_FACTOR: 0.25, // Intensitas minimum di titik terjauh map (agar gempa tetap terasa nyata)

	// Interval pengulangan (detik)
	INITIAL_DELAY: 4, // Detik setelah server start sebelum gempa perdana muncul
	MIN_INTERVAL: 30, // Interval jeda minimum
	MAX_INTERVAL: 55, // Interval jeda maksimum

	// Durasi kejadian gempa (detik)
	DURATION_MIN: 10,
	DURATION_MAX: 16,

	// Konfigurasi getaran kamera
	CAMERA_SHAKE: {
		MAX_ROTATION_DEG: 3.5, // Derajat rotasi sudut kamera
		MAX_OFFSET_STUDS: 1.6, // Amplitudo translasi kamera (Humanoid.CameraOffset)
		FREQ_FAST: 24, // Frekuensi getaran cepat tanah (P-wave)
		FREQ_SLOW: 6.0, // Frekuensi ayunan gelombang permukaan (S-wave)
	},

	// Konfigurasi audio gemuruh bawah tanah (ProSoundEffects asset 9112775181)
	AUDIO: {
		RUMBLE_SOUND_ID: "rbxassetid://9112775181",
		SECONDARY_RUMBLE_ID: "rbxassetid://9112775165",
		MAX_VOLUME: 2.8, // Kencang dan berbobot menggelegar saat dekat dengan episentrum
		MIN_VOLUME: 0.85, // Jelas terdengar meski di titik terjauh map (spawn)
		BASE_PITCH: 1.0, // Kecepatan putar natural 1.0 agar karakter suara terdengar penuh
		EPICENTRUM_3D_VOLUME: 3.0, // Volume sumber suara spasial 3D langsung di part Epicentrum
		ROLLOFF_MIN_DIST: 350, // Jarak radius batas volume maksimal
		ROLLOFF_MAX_DIST: 6000, // Batas rambatan suara spasial kawah
	},

	// Preset jenis gempa vulkanisme
	PRESETS: [
		{
			magnitude: 0.55,
			mmiCategory: "Tremor Vulkanik Harmonik (Skala MMI III-IV)",
			duration: 10,
		},
		{
			magnitude: 0.8,
			mmiCategory: "Gempa Vulkanik Dangkal (Skala MMI V-VI)",
			duration: 13,
		},
		{
			magnitude: 1.0,
			mmiCategory: "Intrusi Magma & Erupsi Vulkanik Hebat (Skala MMI VII)",
			duration: 16,
		},
	],
} as const;

/**
 * Menghitung faktor atenuasi intensitas berdasarkan jarak pemain ke episentrum.
 * Di dekat episentrum (< 400 studs): 1.0 (guncangan dahsyat).
 * Di jarak terjauh map (spawn ~4200 studs): tetap terasa ~0.28 (tremor & gemuruh jelas).
 * @param distance Jarak Euclidean ke episentrum dalam studs
 * @returns Intensitas ternormalisasi 0.25 s.d 1.0
 */
export function calculateDistanceAttenuation(distance: number): number {
	if (distance <= EARTHQUAKE_CONFIG.CORE_RADIUS) {
		return 1.0;
	}

	const distClamped = math.clamp(
		distance,
		EARTHQUAKE_CONFIG.CORE_RADIUS,
		EARTHQUAKE_CONFIG.FAR_RADIUS,
	);

	const ratio =
		(distClamped - EARTHQUAKE_CONFIG.CORE_RADIUS) /
		(EARTHQUAKE_CONFIG.FAR_RADIUS - EARTHQUAKE_CONFIG.CORE_RADIUS);

	// Interpolasi non-linear dari 1.0 turun ke MIN_DISTANCE_FACTOR
	const factor =
		EARTHQUAKE_CONFIG.MIN_DISTANCE_FACTOR +
		(1.0 - EARTHQUAKE_CONFIG.MIN_DISTANCE_FACTOR) * math.pow(1 - ratio, 1.25);

	return math.clamp(factor, EARTHQUAKE_CONFIG.MIN_DISTANCE_FACTOR, 1.0);
}

/**
 * Menghitung fase dan amplop gelombang (envelope) gempa pada waktu t
 * @param elapsed Waktu berjalan sejak gempa mulai (detik)
 * @param duration Durasi total gempa (detik)
 * @returns { phase: EarthquakePhase, envelopeAlpha: number }
 */
export function calculateWaveEnvelope(
	elapsed: number,
	duration: number,
): { phase: "idle" | "p_wave" | "s_wave" | "coda"; envelopeAlpha: number } {
	if (elapsed < 0 || elapsed >= duration) {
		return { phase: "idle", envelopeAlpha: 0 };
	}

	const progress = elapsed / duration;

	// 0% - 25%: Fase P-wave (Onset getaran primer & gemuruh naik)
	if (progress < 0.25) {
		const pProgress = progress / 0.25;
		const alpha = math.sin((pProgress * math.pi) / 2) * 0.55;
		return { phase: "p_wave", envelopeAlpha: math.max(0.15, alpha) };
	}

	// 25% - 65%: Fase S-wave & Gelombang Permukaan (Puncak guncangan dahsyat)
	if (progress < 0.65) {
		const sProgress = (progress - 0.25) / 0.4;
		const peakWave = math.sin(sProgress * math.pi);
		const alpha = 0.55 + peakWave * 0.45; // Mencapai 1.0
		return { phase: "s_wave", envelopeAlpha: alpha };
	}

	// 65% - 100%: Fase Coda (Decay tremor vulkanik mereda perlahan)
	const codaProgress = (progress - 0.65) / 0.35;
	const decay = math.pow(1 - codaProgress, 1.8) * 0.55;
	return { phase: "coda", envelopeAlpha: math.max(0.05, decay) };
}
