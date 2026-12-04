import React, { useState } from "@rbxts/react";
import { useSpring } from "@rbxts/react-ripple";
import { colors, radii, spacing, springs, typography } from "client/ui/tokens";

export type ButtonVariant = "primary" | "secondary" | "danger" | "subtle";

export interface ButtonProps {
	text?: string;
	variant?: ButtonVariant;
	size?: UDim2;
	position?: UDim2;
	anchorPoint?: Vector2;
	cornerRadius?: UDim;
	layoutOrder?: number;
	disabled?: boolean;
	icon?: React.ReactNode;
	onClick?: () => void;
	children?: React.ReactNode;
}

const variantStyles: Record<
	ButtonVariant,
	{
		idleBg: Color3;
		hoverBg: Color3;
		pressBg: Color3;
		textColor: Color3;
		strokeColor?: Color3;
	}
> = {
	primary: {
		idleBg: colors.accent.primary,
		hoverBg: colors.accent.primaryHover,
		pressBg: colors.accent.primaryActive,
		textColor: colors.text.inverse,
	},
	secondary: {
		idleBg: colors.surface.card,
		hoverBg: colors.surface.cardHover,
		pressBg: colors.surface.inset,
		textColor: colors.text.primary,
		strokeColor: colors.stroke.subtle,
	},
	danger: {
		idleBg: colors.accent.danger,
		hoverBg: Color3.fromHex("#FF7071"),
		pressBg: Color3.fromHex("#D6494A"),
		textColor: colors.text.primary,
	},
	subtle: {
		idleBg: colors.surface.inset,
		hoverBg: colors.surface.cardHover,
		pressBg: colors.surface.card,
		textColor: colors.text.secondary,
		strokeColor: colors.stroke.subtle,
	},
};

/**
 * Komponen Button interaktif dengan animasi Ripple spring physics pada hover & press.
 */
export function Button({
	text,
	variant = "primary",
	size = new UDim2(1, 0, 0, 48),
	position,
	anchorPoint,
	cornerRadius = radii.pill,
	layoutOrder,
	disabled = false,
	icon,
	onClick,
	children,
}: ButtonProps) {
	const style = variantStyles[variant];

	const [isHovered, setIsHovered] = useState(false);
	const [isPressed, setIsPressed] = useState(false);

	// Spring animasi scale untuk micro-interaction
	const [scale, scaleSpring] = useSpring(1, springs.snappy);
	// Spring animasi warna background
	const [bgColor, bgSpring] = useSpring(style.idleBg, springs.gentle);

	const updateState = (hovered: boolean, pressed: boolean) => {
		if (disabled) return;
		setIsHovered(hovered);
		setIsPressed(pressed);

		if (pressed) {
			scaleSpring.setGoal(0.97);
			bgSpring.setGoal(style.pressBg);
		} else if (hovered) {
			scaleSpring.setGoal(1.02);
			bgSpring.setGoal(style.hoverBg);
		} else {
			scaleSpring.setGoal(1);
			bgSpring.setGoal(style.idleBg);
		}
	};

	return (
		<textbutton
			Text=""
			Size={size}
			Position={position}
			AnchorPoint={anchorPoint}
			BackgroundColor3={bgColor}
			BackgroundTransparency={disabled ? 0.5 : 0}
			BorderSizePixel={0}
			LayoutOrder={layoutOrder}
			AutoButtonColor={false}
			Active={!disabled}
			Event={{
				MouseEnter: () => updateState(true, isPressed),
				MouseLeave: () => updateState(false, false),
				MouseButton1Down: () => updateState(true, true),
				MouseButton1Up: () => updateState(isHovered, false),
				Activated: () => {
					if (!disabled && onClick) {
						onClick();
					}
				},
			}}
		>
			<uicorner CornerRadius={cornerRadius} />
			<uiscale Scale={scale} />
			{style.strokeColor && (
				<uistroke
					Color={style.strokeColor}
					Transparency={0.5}
					Thickness={1}
					ApplyStrokeMode={Enum.ApplyStrokeMode.Border}
				/>
			)}
			<uipadding
				PaddingLeft={new UDim(0, spacing.lg)}
				PaddingRight={new UDim(0, spacing.lg)}
			/>
			<uilistlayout
				FillDirection={Enum.FillDirection.Horizontal}
				HorizontalAlignment={Enum.HorizontalAlignment.Center}
				VerticalAlignment={Enum.VerticalAlignment.Center}
				SortOrder={Enum.SortOrder.LayoutOrder}
				Padding={new UDim(0, spacing.sm)}
			/>

			{icon && (
				<frame
					Size={new UDim2(0, 20, 0, 20)}
					BackgroundTransparency={1}
					LayoutOrder={1}
				>
					{icon}
				</frame>
			)}

			{text !== undefined && (
				<textlabel
					Text={text}
					TextColor3={style.textColor}
					TextTransparency={disabled ? 0.4 : 0}
					Font={typography.fonts.medium}
					TextSize={typography.sizes.body}
					BackgroundTransparency={1}
					Size={new UDim2(0, 0, 1, 0)}
					AutomaticSize={Enum.AutomaticSize.X}
					LayoutOrder={2}
				/>
			)}

			{children}
		</textbutton>
	);
}
