import { colors } from "./colors";
import { radii } from "./radii";
import { spacing } from "./spacing";
import { springs } from "./springs";
import { typography } from "./typography";

export * from "./colors";
export * from "./radii";
export * from "./spacing";
export * from "./springs";
export * from "./typography";

export const tokens = {
	colors,
	radii,
	spacing,
	springs,
	typography,
} as const;

export type DesignTokens = typeof tokens;
export default tokens;
