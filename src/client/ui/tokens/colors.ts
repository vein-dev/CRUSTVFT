export const colors = {
	bg: {
		main: Color3.fromHex("#0E0F12"),
		subtle: Color3.fromHex("#141519"),
	},
	surface: {
		card: Color3.fromHex("#1C1E24"),
		cardHover: Color3.fromHex("#252830"),
		inset: Color3.fromHex("#121317"),
		elevated: Color3.fromHex("#2C2F38"),
	},
	accent: {
		/** Pure white high-contrast accent untuk tombol aksi dan highlight utama */
		primary: Color3.fromHex("#FFFFFF"),
		primaryHover: Color3.fromHex("#E4E4E7"),
		primaryActive: Color3.fromHex("#A1A1AA"),
		secondary: Color3.fromHex("#71717A"),
		danger: Color3.fromHex("#EF4444"),
		info: Color3.fromHex("#94A3B8"),
	},
	text: {
		primary: Color3.fromHex("#FFFFFF"),
		secondary: Color3.fromHex("#A1A1AA"),
		muted: Color3.fromHex("#52525B"),
		/** Teks gelap kontras tinggi untuk diletakkan di atas elemen berwarna putih/terang */
		inverse: Color3.fromHex("#0E0F12"),
	},
	stroke: {
		subtle: Color3.fromHex("#272A32"),
		strong: Color3.fromHex("#3F434D"),
		focus: Color3.fromHex("#FFFFFF"),
	},
	palette: {
		white: Color3.fromHex("#FFFFFF"),
		gray100: Color3.fromHex("#F4F4F5"),
		gray300: Color3.fromHex("#D4D4D8"),
		gray500: Color3.fromHex("#71717A"),
		gray700: Color3.fromHex("#3F3F46"),
		gray900: Color3.fromHex("#18181B"),
		black: Color3.fromHex("#09090B"),
	},
} as const;

export type Colors = typeof colors;
