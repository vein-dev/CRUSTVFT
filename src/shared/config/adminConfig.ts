const RunService = game.GetService("RunService");

export interface FlySettings {
	/** Kecepatan terbang standar dalam studs/detik */
	baseSpeed: number;
	/** Pengali kecepatan saat menahan tombol sprint (LeftShift) */
	sprintMultiplier: number;
	/** Kecepatan vertikal untuk naik (Space) dan turun (Q / LeftControl) */
	verticalSpeed: number;
}

export interface AdminConfig {
	/**
	 * Daftar User ID Roblox yang memiliki hak akses Admin.
	 * Tambahkan User ID kamu di sini untuk akses di server produksi/game langsung.
	 */
	adminUserIds: number[];
	/**
	 * Jika true, pemilik game (game.CreatorId jika User) otomatis mendapatkan akses admin.
	 */
	allowGameOwner: boolean;
	/**
	 * Jika true, sesi di Roblox Studio (Play Solo / Local Test) otomatis mengizinkan akses admin.
	 */
	allowStudio: boolean;
	/**
	 * Pengaturan fisik terbang
	 */
	flySettings: FlySettings;
}

export const ADMIN_CONFIG: AdminConfig = {
	// Contoh: [12345678, 87654321]
	adminUserIds: [],
	allowGameOwner: true,
	allowStudio: true,
	flySettings: {
		baseSpeed: 55,
		sprintMultiplier: 2.2,
		verticalSpeed: 45,
	},
};

/**
 * Memeriksa apakah seorang player berhak mendapatkan akses fitur admin
 */
export function isPlayerAdmin(player: Player): boolean {
	// Selalu izinkan di Roblox Studio untuk kemudahan testing
	if (ADMIN_CONFIG.allowStudio && RunService.IsStudio()) {
		return true;
	}

	// Periksa apakah UserId terdaftar dalam whitelist admin
	if (ADMIN_CONFIG.adminUserIds.includes(player.UserId)) {
		return true;
	}

	// Periksa apakah pemain adalah pemilik game
	if (ADMIN_CONFIG.allowGameOwner) {
		if (game.CreatorType === Enum.CreatorType.User && game.CreatorId === player.UserId) {
			return true;
		}
	}

	return false;
}
