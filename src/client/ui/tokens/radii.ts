export const radii = {
	none: new UDim(0, 0),
	xs: new UDim(0, 4),
	sm: new UDim(0, 8),
	md: new UDim(0, 12),
	lg: new UDim(0, 16),
	xl: new UDim(0, 20),
	pill: new UDim(1, 0),
} as const;

export type Radii = typeof radii;
