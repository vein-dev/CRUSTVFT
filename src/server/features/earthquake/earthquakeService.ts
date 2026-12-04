import {
	EARTHQUAKE_CONFIG,
} from "shared/features/earthquake/earthquakeConfig";
import { EarthquakePayload } from "shared/features/earthquake/earthquakeTypes";
import { getEarthquakeRemote } from "shared/network/remotes";

const Workspace = game.GetService("Workspace");

let isRunning = false;

/**
 * Mencari part Epicentrum di Workspace atau mengembalikan posisi fallback jika belum ada
 */
export function getEpicentrumPosition(): Vector3 {
	const epicentrum = Workspace.FindFirstChild(EARTHQUAKE_CONFIG.EPICENTRUM_PART_NAME);
	if (epicentrum && epicentrum.IsA("BasePart")) {
		if (!epicentrum.Anchored) {
			epicentrum.Anchored = true;
		}
		return epicentrum.Position;
	}
	return EARTHQUAKE_CONFIG.DEFAULT_EPICENTRUM_POS;
}

/**
 * Memicu kejadian gempa vulkanik ke seluruh client
 * @param customMagnitude Magnitudo opsional (0.1 - 1.0)
 * @param customDuration Durasi opsional (detik)
 */
export function triggerVolcanicEarthquake(
	customMagnitude?: number,
	customDuration?: number,
): EarthquakePayload {
	const remote = getEarthquakeRemote();
	const epicentrumPos = getEpicentrumPosition();

	let magnitude = customMagnitude;
	let duration = customDuration;
	let mmiCategory = "Gempa Vulkanik (Terdeteksi)";

	if (magnitude === undefined) {
		const roll = math.random();
		if (roll < 0.5) {
			const preset = EARTHQUAKE_CONFIG.PRESETS[0];
			magnitude = preset.magnitude;
			duration = duration ?? preset.duration;
			mmiCategory = preset.mmiCategory;
		} else if (roll < 0.85) {
			const preset = EARTHQUAKE_CONFIG.PRESETS[1];
			magnitude = preset.magnitude;
			duration = duration ?? preset.duration;
			mmiCategory = preset.mmiCategory;
		} else {
			const preset = EARTHQUAKE_CONFIG.PRESETS[2];
			magnitude = preset.magnitude;
			duration = duration ?? preset.duration;
			mmiCategory = preset.mmiCategory;
		}
	} else {
		duration = duration ?? math.random(EARTHQUAKE_CONFIG.DURATION_MIN, EARTHQUAKE_CONFIG.DURATION_MAX);
		if (magnitude < 0.6) {
			mmiCategory = "Tremor Vulkanik Harmonik (Skala MMI III-IV)";
		} else if (magnitude < 0.85) {
			mmiCategory = "Gempa Vulkanik Dangkal (Skala MMI V-VI)";
		} else {
			mmiCategory = "Intrusi Magma & Erupsi Vulkanik Hebat (Skala MMI VII)";
		}
	}

	const payload: EarthquakePayload = {
		id: `quake_${os.time()}_${math.random(1000, 9999)}`,
		epicentrumPosition: epicentrumPos,
		magnitude: math.clamp(magnitude, 0.1, 1.0),
		duration: math.clamp(duration, 6, 30),
		serverTime: os.clock(),
		mmiCategory,
	};

	remote.FireAllClients(payload);
	print(
		`[EarthquakeService] Gempa Vulkanik terpicu: Mag ${string.format("%.2f", payload.magnitude)} | Durasi ${payload.duration}s | ${payload.mmiCategory} | Episentrum: ${payload.epicentrumPosition}`,
	);

	return payload;
}

/**
 * Menginisialisasi loop otomatis gempa vulkanisme berkala di sisi server
 */
export function initEarthquakeService(): void {
	if (isRunning) return;
	isRunning = true;

	// Inisialisasi RemoteEvent secara eager agar siap sebelum Client terhubung
	const remote = getEarthquakeRemote();

	// Izinkan pemicuan manual / tes via RemoteEvent dari Client
	remote.OnServerEvent.Connect((player: Player, ...args: unknown[]) => {
		const action = args[0];
		if (action === "TriggerQuake") {
			const mag = typeIs(args[1], "number") ? args[1] : undefined;
			const dur = typeIs(args[2], "number") ? args[2] : undefined;
			print(`[EarthquakeService] Permintaan pemicuan gempa manual oleh ${player.Name}`);
			triggerVolcanicEarthquake(mag, dur);
		}
	});

	// Pastikan part Epicentrum di Workspace ter-anchor
	const epicentrum = Workspace.FindFirstChild(EARTHQUAKE_CONFIG.EPICENTRUM_PART_NAME);
	if (epicentrum && epicentrum.IsA("BasePart")) {
		epicentrum.Anchored = true;
	}

	Workspace.ChildAdded.Connect((child) => {
		if (child.Name === EARTHQUAKE_CONFIG.EPICENTRUM_PART_NAME && child.IsA("BasePart")) {
			child.Anchored = true;
			print("[EarthquakeService] Part Epicentrum terdeteksi dan di-anchor.");
		}
	});

	// Menjalankan scheduler gempa interval realistis
	task.spawn(() => {
		// Delay awal singkat (4 detik) agar gempa perdana segera terjadi saat pemain masuk
		task.wait(EARTHQUAKE_CONFIG.INITIAL_DELAY);

		if (isRunning) {
			print("[EarthquakeService] Memicu gempa vulkanik perdana pada sesi game...");
			triggerVolcanicEarthquake();
		}

		while (isRunning) {
			const waitInterval = math.random(
				EARTHQUAKE_CONFIG.MIN_INTERVAL,
				EARTHQUAKE_CONFIG.MAX_INTERVAL,
			);
			print(
				`[EarthquakeService] Aktivitas vulkanik tenang. Gempa berikutnya diperkirakan dalam ${waitInterval} detik...`,
			);
			task.wait(waitInterval);

			if (!isRunning) break;

			triggerVolcanicEarthquake();
		}
	});

	print("[EarthquakeService] Initialized successfully. Volcanic seismicity active.");
}
