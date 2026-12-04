export const typography = {
	fonts: {
		regular: Enum.Font.Gotham,
		medium: Enum.Font.GothamMedium,
		bold: Enum.Font.GothamBold,
	},
	sizes: {
		xs: 10,
		sm: 12,
		body: 14,
		md: 16,
		lg: 18,
		xl: 22,
		h1: 26,
	},
} as const;

export type Typography = typeof typography;
