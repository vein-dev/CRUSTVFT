import { ADMIN_CONFIG, isPlayerAdmin } from "shared/config/adminConfig";
import { getAdminFlyRemote } from "shared/network/remotes";
import { adminFlyAtom, setAdminStatus, setFlyState } from "./adminFlyAtom";

const Players = game.GetService("Players");
const Workspace = game.GetService("Workspace");
const RunService = game.GetService("RunService");
const UserInputService = game.GetService("UserInputService");
const ContextActionService = game.GetService("ContextActionService");
const GuiService = game.GetService("GuiService");

const localPlayer = Players.LocalPlayer;
const ACTION_FLY_TOGGLE = "AdminFlyToggle";

let renderConn: RBXScriptConnection | undefined;
let diedConn: RBXScriptConnection | undefined;
let charRemovingConn: RBXScriptConnection | undefined;

let currentLinearVelocity: LinearVelocity | undefined;
let currentAlignOrientation: AlignOrientation | undefined;
let currentAttachment: Attachment | undefined;

/**
 * Menghentikan mode terbang dan membersihkan constraint fisika
 */
export function stopFlight(): void {
	if (renderConn) {
		renderConn.Disconnect();
		renderConn = undefined;
	}

	if (currentLinearVelocity) {
		currentLinearVelocity.Destroy();
		currentLinearVelocity = undefined;
	}

	if (currentAlignOrientation) {
		currentAlignOrientation.Destroy();
		currentAlignOrientation = undefined;
	}

	if (currentAttachment) {
		currentAttachment.Destroy();
		currentAttachment = undefined;
	}

	const character = localPlayer.Character;
	if (character) {
		const humanoid = character.FindFirstChildOfClass("Humanoid");
		if (humanoid && humanoid.Health > 0) {
			humanoid.PlatformStand = false;
			humanoid.AutoRotate = true;
			humanoid.ChangeState(Enum.HumanoidStateType.GettingUp);
		}
	}

	setFlyState(false);

	task.spawn(() => {
		pcall(() => {
			const remote = getAdminFlyRemote();
			remote.FireServer(false);
		});
	});
}

/**
 * Memulai mode terbang dengan physics constraint modern (LinearVelocity + AlignOrientation)
 */
export function startFlight(): void {
	const character = localPlayer.Character;
	if (!character) return;

	const humanoid = character.FindFirstChildOfClass("Humanoid");
	const rootPart = character.FindFirstChild("HumanoidRootPart") as BasePart | undefined;

	if (!humanoid || !rootPart || humanoid.Health <= 0) return;

	// Hentikan sesi terbang sebelumnya jika ada
	stopFlight();

	// Matikan kontrol fisika default humanoid agar tidak melawan pergerakan terbang
	humanoid.PlatformStand = true;
	humanoid.AutoRotate = false;

	// Buat Attachment khusus untuk LinearVelocity dan AlignOrientation
	const attachment = new Instance("Attachment");
	attachment.Name = "FlyAttachment";
	attachment.Parent = rootPart;
	currentAttachment = attachment;

	// LinearVelocity untuk mengatur arah dan kecepatan terbang di ruang 3D
	const linearVelocity = new Instance("LinearVelocity");
	linearVelocity.Name = "FlyLinearVelocity";
	linearVelocity.Attachment0 = attachment;
	linearVelocity.MaxForce = math.huge;
	linearVelocity.RelativeTo = Enum.ActuatorRelativeTo.World;
	linearVelocity.VectorVelocity = Vector3.zero;
	linearVelocity.Parent = rootPart;
	currentLinearVelocity = linearVelocity;

	// AlignOrientation untuk mengarahkan rotasi karakter mengikuti orientasi kamera
	const alignOrientation = new Instance("AlignOrientation");
	alignOrientation.Name = "FlyAlignOrientation";
	alignOrientation.Attachment0 = attachment;
	alignOrientation.Mode = Enum.OrientationAlignmentMode.OneAttachment;
	alignOrientation.MaxTorque = math.huge;
	alignOrientation.Responsiveness = 200;
	alignOrientation.CFrame = Workspace.CurrentCamera?.CFrame ?? rootPart.CFrame;
	alignOrientation.Parent = rootPart;
	currentAlignOrientation = alignOrientation;

	setFlyState(true);

	task.spawn(() => {
		pcall(() => {
			const remote = getAdminFlyRemote();
			remote.FireServer(true);
		});
	});

	// Loop pergerakan frame-by-frame
	renderConn = RunService.RenderStepped.Connect(() => {
		const curChar = localPlayer.Character;
		const curHumanoid = curChar?.FindFirstChildOfClass("Humanoid");
		const curRoot = curChar?.FindFirstChild("HumanoidRootPart") as BasePart | undefined;

		if (!curChar || !curHumanoid || !curRoot || curHumanoid.Health <= 0) {
			stopFlight();
			return;
		}

		const camera = Workspace.CurrentCamera;
		const camCF = camera?.CFrame ?? new CFrame();
		const lookVector = camCF.LookVector;
		const rightVector = camCF.RightVector;
		const upVector = new Vector3(0, 1, 0);

		// Baca input tombol keyboard
		const isW = UserInputService.IsKeyDown(Enum.KeyCode.W) || UserInputService.IsKeyDown(Enum.KeyCode.Up);
		const isS = UserInputService.IsKeyDown(Enum.KeyCode.S) || UserInputService.IsKeyDown(Enum.KeyCode.Down);
		const isA = UserInputService.IsKeyDown(Enum.KeyCode.A) || UserInputService.IsKeyDown(Enum.KeyCode.Left);
		const isD = UserInputService.IsKeyDown(Enum.KeyCode.D) || UserInputService.IsKeyDown(Enum.KeyCode.Right);
		const isSpace = UserInputService.IsKeyDown(Enum.KeyCode.Space);
		const isDescend =
			UserInputService.IsKeyDown(Enum.KeyCode.LeftControl) ||
			UserInputService.IsKeyDown(Enum.KeyCode.Q) ||
			UserInputService.IsKeyDown(Enum.KeyCode.RightControl);
		const isSprint =
			UserInputService.IsKeyDown(Enum.KeyCode.LeftShift) || UserInputService.IsKeyDown(Enum.KeyCode.RightShift);

		let moveDir = new Vector3(0, 0, 0);

		if (isW) moveDir = moveDir.add(lookVector);
		if (isS) moveDir = moveDir.sub(lookVector);
		if (isD) moveDir = moveDir.add(rightVector);
		if (isA) moveDir = moveDir.sub(rightVector);
		if (isSpace) moveDir = moveDir.add(upVector);
		if (isDescend) moveDir = moveDir.sub(upVector);

		// Dukungan gamepad thumbstick / kontrol analog jika tombol keyboard tidak ditekan
		if (!isW && !isS && !isA && !isD && curHumanoid.MoveDirection.Magnitude > 0.05) {
			const horizontalDir = curHumanoid.MoveDirection;
			moveDir = moveDir.add(new Vector3(horizontalDir.X, 0, horizontalDir.Z));
		}

		const settings = ADMIN_CONFIG.flySettings;
		const speedMultiplier = isSprint ? settings.sprintMultiplier : 1;
		const targetSpeed = settings.baseSpeed * speedMultiplier;

		if (moveDir.Magnitude > 0.001) {
			linearVelocity.VectorVelocity = moveDir.Unit.mul(targetSpeed);
		} else {
			linearVelocity.VectorVelocity = Vector3.zero;
		}

		if (camera) {
			alignOrientation.CFrame = camera.CFrame;
		}
	});
}

/**
 * Toggle mode terbang
 */
export function toggleFlight(): void {
	const state = adminFlyAtom();
	const isAdmin = state.isAdmin || localPlayer.GetAttribute("IsAdmin") === true;

	if (!isAdmin) {
		return;
	}

	if (state.isFlying) {
		stopFlight();
	} else {
		startFlight();
	}
}

/**
 * Listener untuk karakter baru atau mati
 */
function bindCharacterEvents(character: Model): void {
	if (diedConn) {
		diedConn.Disconnect();
		diedConn = undefined;
	}

	const humanoid = character.WaitForChild("Humanoid") as Humanoid;
	diedConn = humanoid.Died.Connect(() => {
		stopFlight();
	});
}

/**
 * Menginisialisasi input dan lifecycle admin fly controller
 */
export function initAdminFlyController(): () => void {
	// Sinkronisasi status admin awal dan dengarkan perubahan dari server
	const syncAdmin = () => {
		const isAdmin = isPlayerAdmin(localPlayer) || localPlayer.GetAttribute("IsAdmin") === true;
		setAdminStatus(isAdmin);
		if (!isAdmin && adminFlyAtom().isFlying) {
			stopFlight();
		}
	};
	syncAdmin();

	// Pantau perubahan status admin dari server
	const adminAttrConn = localPlayer.GetAttributeChangedSignal("IsAdmin").Connect(syncAdmin);

	// Input listener keyboard (Tombol F)
	const inputBeganConn = UserInputService.InputBegan.Connect((input: InputObject, gameProcessed: boolean) => {
		if (gameProcessed) return;
		if (UserInputService.GetFocusedTextBox() !== undefined) return;
		if (GuiService.MenuIsOpen) return;

		if (input.KeyCode === Enum.KeyCode.F) {
			toggleFlight();
		}
	});

	// Daftarkan ContextActionService untuk touch button (mobile) dan gamepad
	ContextActionService.BindAction(
		ACTION_FLY_TOGGLE,
		(_actionName: string, state: Enum.UserInputState) => {
			if (state !== Enum.UserInputState.Begin) return Enum.ContextActionResult.Pass;
			if (UserInputService.GetFocusedTextBox() !== undefined) return Enum.ContextActionResult.Pass;
			if (GuiService.MenuIsOpen) return Enum.ContextActionResult.Pass;

			toggleFlight();
			return Enum.ContextActionResult.Sink;
		},
		true,
		Enum.KeyCode.F,
		Enum.KeyCode.ButtonY,
	);
	ContextActionService.SetTitle(ACTION_FLY_TOGGLE, "Fly (F)");

	// Setup karakter saat ini jika sudah ada
	if (localPlayer.Character) {
		bindCharacterEvents(localPlayer.Character);
	}

	// Setup saat karakter respawn
	const charAddedConn = localPlayer.CharacterAdded.Connect((newChar: Model) => {
		stopFlight();
		bindCharacterEvents(newChar);
	});

	if (charRemovingConn) {
		charRemovingConn.Disconnect();
	}
	charRemovingConn = localPlayer.CharacterRemoving.Connect(() => {
		stopFlight();
	});

	print("[AdminFlyController] Initialized successfully");

	return () => {
		stopFlight();
		adminAttrConn.Disconnect();
		inputBeganConn.Disconnect();
		charAddedConn.Disconnect();
		if (charRemovingConn) charRemovingConn.Disconnect();
		if (diedConn) diedConn.Disconnect();
		ContextActionService.UnbindAction(ACTION_FLY_TOGGLE);
	};
}
