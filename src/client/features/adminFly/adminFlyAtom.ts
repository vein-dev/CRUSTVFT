import { atom } from "@rbxts/charm";

export interface AdminFlyState {
	isAdmin: boolean;
	isFlying: boolean;
}

export const adminFlyAtom = atom<AdminFlyState>({
	isAdmin: false,
	isFlying: false,
});

export function setAdminStatus(isAdmin: boolean): void {
	adminFlyAtom((prev) => ({
		...prev,
		isAdmin,
	}));
}

export function setFlyState(isFlying: boolean): void {
	adminFlyAtom((prev) => ({
		...prev,
		isFlying,
	}));
}
