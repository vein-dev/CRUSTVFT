import { isPlayerAdmin } from "shared/config/adminConfig";
import { getAdminFlyRemote } from "shared/network/remotes";

const Players = game.GetService("Players");

/**
 * Menginisialisasi service admin di sisi server
 */
export function initAdminService(): void {
	const flyRemote = getAdminFlyRemote();

	const evaluatePlayer = (player: Player) => {
		const admin = isPlayerAdmin(player);
		player.SetAttribute("IsAdmin", admin);
		player.SetAttribute("IsFlying", false);

		if (admin) {
			print(`[AdminService] Akses admin diberikan kepada ${player.Name} (${player.UserId})`);
		}
	};

	Players.PlayerAdded.Connect(evaluatePlayer);
	for (const player of Players.GetPlayers()) {
		evaluatePlayer(player);
	}

	flyRemote.OnServerEvent.Connect((player: Player, ...args: unknown[]) => {
		const isFlying = args[0] === true;
		if (!isPlayerAdmin(player)) {
			warn(`[AdminService] Percobaan terbang tidak sah oleh non-admin: ${player.Name} (${player.UserId})`);
			player.SetAttribute("IsFlying", false);
			return;
		}

		player.SetAttribute("IsFlying", isFlying);
	});

	print("[AdminService] Initialized successfully");
}
