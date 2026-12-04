const ReplicatedStorage = game.GetService("ReplicatedStorage");
const RunService = game.GetService("RunService");

const REMOTES_FOLDER_NAME = "CRUST_Remotes";

/**
 * Mendapatkan atau membuat folder penampung Remote instances di ReplicatedStorage
 */
export function getRemotesFolder(): Folder {
	if (RunService.IsServer()) {
		let folder = ReplicatedStorage.FindFirstChild(REMOTES_FOLDER_NAME) as Folder | undefined;
		if (!folder) {
			folder = new Instance("Folder");
			folder.Name = REMOTES_FOLDER_NAME;
			folder.Parent = ReplicatedStorage;
		}
		return folder;
	} else {
		let folder = ReplicatedStorage.FindFirstChild(REMOTES_FOLDER_NAME) as Folder | undefined;
		if (!folder) {
			folder = ReplicatedStorage.WaitForChild(REMOTES_FOLDER_NAME, 10) as Folder | undefined;
		}
		if (!folder) {
			error(`[Network] Folder '${REMOTES_FOLDER_NAME}' tidak ditemukan di ReplicatedStorage!`);
		}
		return folder;
	}
}

/**
 * Mendapatkan atau membuat RemoteEvent untuk toggle Admin Fly
 */
export function getAdminFlyRemote(): RemoteEvent {
	const folder = getRemotesFolder();
	const remoteName = "AdminFlyToggle";

	if (RunService.IsServer()) {
		let remote = folder.FindFirstChild(remoteName) as RemoteEvent | undefined;
		if (!remote) {
			remote = new Instance("RemoteEvent");
			remote.Name = remoteName;
			remote.Parent = folder;
		}
		return remote;
	} else {
		let remote = folder.FindFirstChild(remoteName) as RemoteEvent | undefined;
		if (!remote) {
			remote = folder.WaitForChild(remoteName, 20) as RemoteEvent | undefined;
		}
		if (!remote) {
			error(`[Network] RemoteEvent '${remoteName}' tidak ditemukan di folder '${REMOTES_FOLDER_NAME}'!`);
		}
		return remote;
	}
}

/**
 * Mendapatkan atau membuat RemoteEvent untuk simulasi Gempa Vulkanisme
 */
export function getEarthquakeRemote(): RemoteEvent {
	const folder = getRemotesFolder();
	const remoteName = "EarthquakeEvent";

	if (RunService.IsServer()) {
		let remote = folder.FindFirstChild(remoteName) as RemoteEvent | undefined;
		if (!remote) {
			remote = new Instance("RemoteEvent");
			remote.Name = remoteName;
			remote.Parent = folder;
		}
		return remote;
	} else {
		let remote = folder.FindFirstChild(remoteName) as RemoteEvent | undefined;
		if (!remote) {
			remote = folder.WaitForChild(remoteName, 20) as RemoteEvent | undefined;
		}
		if (!remote) {
			error(`[Network] RemoteEvent '${remoteName}' tidak ditemukan di folder '${REMOTES_FOLDER_NAME}'!`);
		}
		return remote;
	}
}
