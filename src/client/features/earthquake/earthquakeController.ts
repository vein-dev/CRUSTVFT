import {
	EARTHQUAKE_CONFIG,
	calculateDistanceAttenuation,
	calculateWaveEnvelope,
} from "shared/features/earthquake/earthquakeConfig";
import { EarthquakePayload } from "shared/features/earthquake/earthquakeTypes";
import { getEarthquakeRemote } from "shared/network/remotes";
import {
	earthquakeAtom,
	setEarthquakeActive,
	setEarthquakeInactive,
	updateEarthquakeIntensity,
} from "./earthquakeAtom";

const ContentProvider = game.GetService("ContentProvider");
const Players = game.GetService("Players");
const RunService = game.GetService("RunService");
const SoundService = game.GetService("SoundService");
const UserInputService = game.GetService("UserInputService");
const Workspace = game.GetService("Workspace");

const player = Players.LocalPlayer;

const RENDER_STEP_NAME = "CRUST_VolcanicEarthquakeShake";

let rumbleSound: Sound | undefined;
let epicentrumSound: Sound | undefined;
let dustEmitter: ParticleEmitter | undefined;
let originalWalkSpeed: number | undefined;
let activeQuakeId = 0;

/**
 * Mendapatkan atau membuat instance Sound gemuruh 2D lokal di SoundService
 */
function getOrCreateRumbleSound(): Sound {
	if (rumbleSound && rumbleSound.Parent) {
		rumbleSound.SoundId = EARTHQUAKE_CONFIG.AUDIO.RUMBLE_SOUND_ID;
		return rumbleSound;
	}

	const existing = SoundService.FindFirstChild("CRUST_EarthquakeRumble") as Sound | undefined;
	if (existing) {
		existing.SoundId = EARTHQUAKE_CONFIG.AUDIO.RUMBLE_SOUND_ID;
		existing.PlaybackSpeed = EARTHQUAKE_CONFIG.AUDIO.BASE_PITCH;
		rumbleSound = existing;
		return existing;
	}

	const sound = new Instance("Sound");
	sound.Name = "CRUST_EarthquakeRumble";
	sound.SoundId = EARTHQUAKE_CONFIG.AUDIO.RUMBLE_SOUND_ID;
	sound.Volume = 0;
	sound.Looped = true;
	sound.PlaybackSpeed = EARTHQUAKE_CONFIG.AUDIO.BASE_PITCH;
	sound.Parent = SoundService;

	rumbleSound = sound;
	return sound;
}

/**
 * Mendapatkan atau membuat instance Sound 3D spasial di part Epicentrum
 */
function getOrCreateEpicentrum3dSound(epicentrumPos: Vector3): Sound | undefined {
	if (epicentrumSound && epicentrumSound.Parent) {
		epicentrumSound.SoundId = EARTHQUAKE_CONFIG.AUDIO.RUMBLE_SOUND_ID;
		return epicentrumSound;
	}

	let targetPart = Workspace.FindFirstChild(EARTHQUAKE_CONFIG.EPICENTRUM_PART_NAME) as BasePart | undefined;
	if (!targetPart) {
		// Buat proxy part invisible di posisi episentrum jika part belum ter-stream
		const proxy = new Instance("Part");
		proxy.Name = "CRUST_EpicentrumAudioProxy";
		proxy.Size = new Vector3(4, 4, 4);
		proxy.CFrame = new CFrame(epicentrumPos);
		proxy.Transparency = 1;
		proxy.CanCollide = false;
		proxy.Anchored = true;
		proxy.Parent = Workspace;
		targetPart = proxy;
	}

	const existing = targetPart.FindFirstChild("CRUST_Epicentrum3dSound") as Sound | undefined;
	if (existing) {
		existing.SoundId = EARTHQUAKE_CONFIG.AUDIO.RUMBLE_SOUND_ID;
		existing.PlaybackSpeed = EARTHQUAKE_CONFIG.AUDIO.BASE_PITCH;
		epicentrumSound = existing;
		return existing;
	}

	const sound = new Instance("Sound");
	sound.Name = "CRUST_Epicentrum3dSound";
	sound.SoundId = EARTHQUAKE_CONFIG.AUDIO.RUMBLE_SOUND_ID;
	sound.Volume = 0;
	sound.Looped = true;
	sound.RollOffMode = Enum.RollOffMode.InverseTapered;
	sound.RollOffMinDistance = EARTHQUAKE_CONFIG.AUDIO.ROLLOFF_MIN_DIST;
	sound.RollOffMaxDistance = EARTHQUAKE_CONFIG.AUDIO.ROLLOFF_MAX_DIST;
	sound.PlaybackSpeed = EARTHQUAKE_CONFIG.AUDIO.BASE_PITCH;
	sound.Parent = targetPart;

	epicentrumSound = sound;
	return sound;
}

/**
 * Menyiapkan partikel debu seismik di kaki karakter
 */
function setupDustEmitter(character: Model): ParticleEmitter | undefined {
	const rootPart = character.FindFirstChild("HumanoidRootPart") as BasePart | undefined;
	if (!rootPart) return undefined;

	let attachment = rootPart.FindFirstChild("EarthquakeDustAttachment") as Attachment | undefined;
	if (!attachment) {
		attachment = new Instance("Attachment");
		attachment.Name = "EarthquakeDustAttachment";
		attachment.Position = new Vector3(0, -2.5, 0); // Di bagian kaki
		attachment.Parent = rootPart;
	}

	let emitter = attachment.FindFirstChild("EarthquakeDust") as ParticleEmitter | undefined;
	if (!emitter) {
		emitter = new Instance("ParticleEmitter");
		emitter.Name = "EarthquakeDust";
		emitter.Texture = "rbxasset://textures/particles/smoke_main.dds";
		emitter.Rate = 0;
		emitter.Lifetime = new NumberRange(0.6, 1.2);
		emitter.Speed = new NumberRange(1.5, 4.0);
		emitter.SpreadAngle = new Vector2(45, 45);
		emitter.Size = new NumberSequence([
			new NumberSequenceKeypoint(0, 0.4),
			new NumberSequenceKeypoint(0.5, 1.8),
			new NumberSequenceKeypoint(1, 2.5),
		]);
		emitter.Transparency = new NumberSequence([
			new NumberSequenceKeypoint(0, 0.6),
			new NumberSequenceKeypoint(0.4, 0.45),
			new NumberSequenceKeypoint(1, 1),
		]);
		emitter.Color = new ColorSequence(Color3.fromRGB(180, 165, 150));
		emitter.Parent = attachment;
	}
	dustEmitter = emitter;
	return emitter;
}

/**
 * Membersihkan efek fisik dan audio saat gempa selesai
 */
function cleanupEarthquake(): void {
	RunService.UnbindFromRenderStep(RENDER_STEP_NAME);

	if (rumbleSound) {
		rumbleSound.Volume = 0;
		rumbleSound.Stop();
	}

	if (epicentrumSound) {
		epicentrumSound.Volume = 0;
		epicentrumSound.Stop();
	}

	if (dustEmitter) {
		dustEmitter.Rate = 0;
	}

	const character = player.Character;
	if (character) {
		const humanoid = character.FindFirstChildOfClass("Humanoid");
		if (humanoid) {
			humanoid.CameraOffset = Vector3.zero;
			if (originalWalkSpeed !== undefined) {
				humanoid.WalkSpeed = originalWalkSpeed;
				originalWalkSpeed = undefined;
			}
		}
	}

	setEarthquakeInactive();
}

/**
 * Memulai penanganan gempa vulkanisme di sisi client
 */
function handleEarthquakePayload(payload: EarthquakePayload): void {
	activeQuakeId += 1;
	const currentId = activeQuakeId;

	const epicentrumPos = payload.epicentrumPosition;
	const character = player.Character;
	const rootPart = character?.FindFirstChild("HumanoidRootPart") as BasePart | undefined;
	const initialPos = rootPart ? rootPart.Position : Vector3.zero;
	const initialDist = initialPos.sub(epicentrumPos).Magnitude;

	setEarthquakeActive(payload.magnitude, payload.mmiCategory, initialDist);

	// Inisialisasi 2D lokal audio
	const sound = getOrCreateRumbleSound();
	sound.Volume = EARTHQUAKE_CONFIG.AUDIO.MIN_VOLUME;
	if (!sound.IsPlaying) {
		sound.TimePosition = 0;
		sound.Play();
	}

	// Inisialisasi 3D spasial audio di Episentrum
	const epiSound = getOrCreateEpicentrum3dSound(epicentrumPos);
	if (epiSound && !epiSound.IsPlaying) {
		epiSound.TimePosition = 0;
		epiSound.Play();
	}

	if (character) {
		setupDustEmitter(character);
		const humanoid = character.FindFirstChildOfClass("Humanoid");
		if (humanoid && originalWalkSpeed === undefined) {
			originalWalkSpeed = humanoid.WalkSpeed;
		}
	}

	const startTime = os.clock();
	const duration = payload.duration;
	const magnitude = payload.magnitude;

	RunService.BindToRenderStep(
		RENDER_STEP_NAME,
		Enum.RenderPriority.Camera.Value + 1,
		() => {
			if (currentId !== activeQuakeId) {
				return;
			}

			const now = os.clock();
			const elapsed = now - startTime;

			if (elapsed >= duration) {
				cleanupEarthquake();
				return;
			}

			// 1. Hitung jarak aktual ke episentrum
			const currentRoot = player.Character?.FindFirstChild("HumanoidRootPart") as BasePart | undefined;
			const currentPos = currentRoot ? currentRoot.Position : epicentrumPos;
			const distance = currentPos.sub(epicentrumPos).Magnitude;

			// 2. Hitung faktor atenuasi jarak & amplop waktu gelombang
			const distanceFactor = calculateDistanceAttenuation(distance);
			const { phase, envelopeAlpha } = calculateWaveEnvelope(elapsed, duration);

			// Intensitas gabungan (0.0 s.d 1.0)
			const intensity = math.clamp(magnitude * distanceFactor * envelopeAlpha, 0, 1);

			// 3. Noise getaran seismik
			const fastFreq = EARTHQUAKE_CONFIG.CAMERA_SHAKE.FREQ_FAST;
			const slowFreq = EARTHQUAKE_CONFIG.CAMERA_SHAKE.FREQ_SLOW;

			const nFast1 = math.noise(now * fastFreq, 0, 0); // P-wave tremor
			const nFast2 = math.noise(0, now * fastFreq, 10);
			const nSlowRoll = math.noise(now * slowFreq, 20, 20); // Rayleigh & Love wave sway
			const nSlowPitch = math.noise(30, now * slowFreq, 0);

			// Sample getaran seismik untuk UI dan modulasi audio (-1.0 s.d 1.0)
			const waveSample = math.clamp(
				(nFast1 * 0.6 + nSlowRoll * 0.4) * (intensity / math.max(0.01, magnitude)),
				-1,
				1,
			);

			// 4. Audio synthesis: volume & pitch dinamis mengikuti jarak ke episentrum & simpangan getaran tanah
			const vibrationMod = 0.85 + math.abs(waveSample) * 0.35; // Suara berdenyut saat tanah berguncang

			if (sound) {
				const minVol = EARTHQUAKE_CONFIG.AUDIO.MIN_VOLUME;
				const maxVol = EARTHQUAKE_CONFIG.AUDIO.MAX_VOLUME;
				const targetVol = (minVol + intensity * (maxVol - minVol)) * vibrationMod;
				sound.Volume = math.clamp(targetVol, minVol * 0.7, maxVol);
				const microMod = waveSample * 0.05;
				sound.PlaybackSpeed = math.clamp(EARTHQUAKE_CONFIG.AUDIO.BASE_PITCH + microMod, 0.92, 1.08);
			}

			if (epiSound) {
				// Volume spasial 3D langsung di episentrum kawah
				const target3dVol =
					EARTHQUAKE_CONFIG.AUDIO.EPICENTRUM_3D_VOLUME * envelopeAlpha * magnitude * vibrationMod;
				epiSound.Volume = math.clamp(target3dVol, 0, EARTHQUAKE_CONFIG.AUDIO.EPICENTRUM_3D_VOLUME);
				epiSound.PlaybackSpeed = math.clamp(EARTHQUAKE_CONFIG.AUDIO.BASE_PITCH + waveSample * 0.04, 0.92, 1.08);
			}

			// 5. Efek Fisik Karakter & Partikel Debu
			const curChar = player.Character;
			if (curChar) {
				const humanoid = curChar.FindFirstChildOfClass("Humanoid");
				if (humanoid && originalWalkSpeed !== undefined) {
					if (phase === "s_wave" && intensity > 0.45) {
						const stumbleSpeed = originalWalkSpeed * (1 - intensity * 0.35);
						humanoid.WalkSpeed = math.max(stumbleSpeed, 8);
					} else {
						humanoid.WalkSpeed = originalWalkSpeed;
					}
				}

				if (dustEmitter) {
					const onGround = humanoid && humanoid.FloorMaterial !== Enum.Material.Air;
					if (onGround && intensity > 0.3) {
						dustEmitter.Rate = math.floor(intensity * 40);
					} else {
						dustEmitter.Rate = 0;
					}
				}
			}

			// 6. Perlin Noise Multi-Frekuensi untuk Camera Shake Realistis
			const reducedMotion = earthquakeAtom().reducedMotion;
			const shakeMultiplier = reducedMotion ? 0.25 : 1.0;

			// Simpangan rotasi sudut
			const maxRad = math.rad(EARTHQUAKE_CONFIG.CAMERA_SHAKE.MAX_ROTATION_DEG);
			const pitch = (nFast1 * 0.45 + nSlowPitch * 0.55) * maxRad * intensity * shakeMultiplier;
			const yaw = nFast2 * 0.4 * maxRad * intensity * shakeMultiplier;
			const roll = nSlowRoll * 0.9 * maxRad * intensity * shakeMultiplier;

			// Simpangan translasi getaran tanah
			const maxOffset = EARTHQUAKE_CONFIG.CAMERA_SHAKE.MAX_OFFSET_STUDS;
			const ox = (math.noise(now * 15, 5, 5) * 2 - 1) * maxOffset * intensity * shakeMultiplier;
			const oy = (math.noise(now * 22, 12, 8) * 2 - 1) * maxOffset * intensity * shakeMultiplier;
			const oz = (math.noise(now * 12, 2, 9) * 2 - 1) * (maxOffset * 0.7) * intensity * shakeMultiplier;

			// Terapkan ke Humanoid.CameraOffset untuk translational shake yang sangat jelas & halus
			if (curChar) {
				const humanoid = curChar.FindFirstChildOfClass("Humanoid");
				if (humanoid) {
					humanoid.CameraOffset = new Vector3(ox, oy, oz);
				}
			}

			// Terapkan rotasi ke CurrentCamera
			const currentCam = Workspace.CurrentCamera;
			if (currentCam) {
				currentCam.CFrame = currentCam.CFrame.mul(CFrame.Angles(pitch, yaw, roll));
			}

			// Perbarui atom Charm
			updateEarthquakeIntensity(intensity, phase, distance, waveSample);
		},
	);
}

/**
 * Menginisialisasi controller gempa vulkanik di sisi client
 */
export function initEarthquakeController(): void {
	const remote = getEarthquakeRemote();

	remote.OnClientEvent.Connect((...args: unknown[]) => {
		const payload = args[0] as EarthquakePayload | undefined;
		if (payload && payload.magnitude !== undefined && payload.duration !== undefined) {
			print(
				`[EarthquakeClient] Menerima sinyal gempa vulkanik: Mag ${payload.magnitude} | Durasi ${payload.duration}s | ${payload.mmiCategory}`,
			);
			handleEarthquakePayload(payload);
		}
	});

	// Preload audio gempa 9112775181 agar siap diputar seketika
	const sound = getOrCreateRumbleSound();
	task.spawn(() => {
		pcall(() => {
			ContentProvider.PreloadAsync([sound]);
			print(`[EarthquakeController] Audio gempa (${EARTHQUAKE_CONFIG.AUDIO.RUMBLE_SOUND_ID}) berhasil dipreload.`);
		});
	});

	// Reset walkspeed & camera offset saat karakter respawn
	player.CharacterAdded.Connect((newChar) => {
		originalWalkSpeed = undefined;
		setupDustEmitter(newChar);
	});

	// Keybind 'G' untuk memicu gempa vulkanik secara instan (untuk kemudahan testing / demonstrasi)
	UserInputService.InputBegan.Connect((input, gameProcessed) => {
		if (gameProcessed) return;
		if (input.KeyCode === Enum.KeyCode.G) {
			print("[EarthquakeClient] Tombol 'G' ditekan: Mengirim sinyal pemicu gempa ke server...");
			remote.FireServer("TriggerQuake");
		}
	});

	print("[EarthquakeController] Initialized successfully. Seismicity active. (Tekan 'G' untuk pemicu instan)");
}
