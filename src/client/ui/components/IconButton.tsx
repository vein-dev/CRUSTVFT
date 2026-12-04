import React, { useState } from "@rbxts/react";
import { useSpring } from "@rbxts/react-ripple";
import { colors, radii, springs } from "client/ui/tokens";

export type IconButtonVariant = "default" | "accent" | "danger" | "ghost";

export interface IconButtonProps {
	icon: React.ReactNode;
	size?: number;
	variant?: IconButtonVariant;
	active?: boolean;
	disabled?: boolean;
	position?: UDim2;
	anchorPoint?: Vector2;
	layoutOrder?: number;
	onClick?: () => void;
}

/**
 * Tombol aksi bulat (circular button) untuk ikon Lucide, action bars, dan navigation rail.
 * Memiliki animasi Ripple scale dan transisi background saat hover, click, atau active.
 */
export function IconButton({
	icon,
	size = 40,
	variant = "default",
	active = false,
	disabled = false,
	position,
	anchorPoint,
	layoutOrder,
	onClick,
}: IconButtonProps) {
	const [isHovered, setIsHovered] = useState(false);
	const [isPressed, setIsPressed] = useState(false);

	const getTargetColor = (hovered: boolean, pressed: boolean, isActive: boolean): Color3 => {
		if (isActive) {
			return pressed
				? colors.accent.primaryActive
				: hovered
				? colors.accent.primaryHover
				: colors.accent.primary;
		}

		switch (variant) {
			case "accent":
				return pressed
					? colors.accent.primaryActive
					: hovered
					? colors.accent.primaryHover
					: colors.accent.primary;
			case "danger":
				return pressed
					? Color3.fromHex("#D6494A")
					: hovered
					? Color3.fromHex("#FF7071")
					: colors.accent.danger;
			case "ghost":
				return pressed
					? colors.surface.card
					: hovered
					? colors.surface.inset
					: colors.bg.main;
			case "default":
			default:
				return pressed
					? colors.surface.card
					: hovered
					? colors.surface.cardHover
					: colors.surface.inset;
		}
	};

	const [scale, scaleSpring] = useSpring(1, springs.snappy);
	const [bgColor, bgSpring] = useSpring(
		getTargetColor(false, false, active),
		springs.gentle,
	);

	const updateState = (hovered: boolean, pressed: boolean) => {
		if (disabled) return;
		setIsHovered(hovered);
		setIsPressed(pressed);

		if (pressed) {
			scaleSpring.setGoal(0.92);
		} else if (hovered) {
			scaleSpring.setGoal(1.08);
		} else {
			scaleSpring.setGoal(1);
		}

		bgSpring.setGoal(getTargetColor(hovered, pressed, active));
	};

	// Update background jika prop `active` berubah dari parent
	React.useEffect(() => {
		bgSpring.setGoal(getTargetColor(isHovered, isPressed, active));
	}, [active, variant]);

	return (
		<textbutton
			Text=""
			Size={UDim2.fromOffset(size, size)}
			Position={position}
			AnchorPoint={anchorPoint}
			BackgroundColor3={bgColor}
			BackgroundTransparency={variant === "ghost" && !active && !isHovered ? 1 : 0}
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
			<uicorner CornerRadius={radii.pill} />
			<uiscale Scale={scale} />
			<uistroke
				Color={active ? colors.accent.primary : colors.stroke.subtle}
				Transparency={active ? 0.2 : 0.6}
				Thickness={1}
				ApplyStrokeMode={Enum.ApplyStrokeMode.Border}
			/>
			<frame
				Size={new UDim2(1, 0, 1, 0)}
				BackgroundTransparency={1}
			>
				<uilistlayout
					HorizontalAlignment={Enum.HorizontalAlignment.Center}
					VerticalAlignment={Enum.VerticalAlignment.Center}
				/>
				{icon}
			</frame>
		</textbutton>
	);
}
