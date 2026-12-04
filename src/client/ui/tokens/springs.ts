import { SpringOptions } from "@rbxts/ripple";

export const springs = {
	/** Transisi halus untuk hover, highlight, dan elemen subtle */
	gentle: { tension: 170, friction: 18 } as SpringOptions,
	/** Respons cepat dan tactile untuk klik tombol, toggle, dan aksi langsung */
	snappy: { tension: 280, friction: 22 } as SpringOptions,
	/** Efek membal untuk popup, dialog, alert badge, dan modal */
	bouncy: { tension: 220, friction: 14 } as SpringOptions,
} as const;

export type Springs = typeof springs;
