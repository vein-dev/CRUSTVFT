import React, { useState } from "@rbxts/react";
import { useAtom } from "@rbxts/react-charm";
import { useSpring } from "@rbxts/react-ripple";
import { BookOpen } from "@nrbx/lucide";
import { colors, radii, spacing, springs, typography } from "client/ui/tokens";
import { learningMaterialAtom, toggleLearningMaterial } from "../learningMaterialAtom";

/**
 * Tombol HUD persisten untuk membuka/menutup Panel Materi (aman di CoreUISafeInsets, mobile-friendly >= 44px)
 */
export function LearningMaterialHudButton(): React.ReactElement {
	const state = useAtom(learningMaterialAtom);
	const isOpen = state.isOpen;

	const [isHovered, setIsHovered] = useState(false);
	const [isPressed, setIsPressed] = useState(false);

	const [scaleBinding, scaleSpring] = useSpring(1, springs.snappy);

	const updateInteraction = (hovered: boolean, pressed: boolean) => {
		setIsHovered(hovered);
		setIsPressed(pressed);
		if (pressed) {
			scaleSpring.setGoal(0.95);
		} else if (hovered) {
			scaleSpring.setGoal(1.04);
		} else {
			scaleSpring.setGoal(1);
		}
	};

	const bgColor = isOpen
		? colors.accent.primary
		: isPressed
		? colors.surface.inset
		: isHovered
		? colors.surface.cardHover
		: colors.surface.card;

	const contentColor = isOpen ? colors.text.inverse : colors.text.primary;

	return (
		<screengui
			key="LearningMaterialHudGui"
			ResetOnSpawn={false}
			ScreenInsets={Enum.ScreenInsets.CoreUISafeInsets}
			ZIndexBehavior={Enum.ZIndexBehavior.Sibling}
			DisplayOrder={40}
		>
			<textbutton
				key="MaterialButton"
				AnchorPoint={new Vector2(1, 0)}
				Position={new UDim2(1, -16, 0, 12)}
				Size={new UDim2(0, 122, 0, 44)}
				BackgroundColor3={bgColor}
				BackgroundTransparency={isOpen ? 0 : 0.08}
				BorderSizePixel={0}
				Text=""
				AutoButtonColor={false}
				Event={{
					MouseEnter: () => updateInteraction(true, isPressed),
					MouseLeave: () => updateInteraction(false, false),
					MouseButton1Down: () => updateInteraction(true, true),
					MouseButton1Up: () => updateInteraction(isHovered, false),
					Activated: () => toggleLearningMaterial(),
				}}
			>
				<uicorner CornerRadius={radii.pill} />
				<uiscale Scale={scaleBinding} />
				<uistroke
					Color={isOpen ? colors.accent.primary : colors.stroke.strong}
					Thickness={1.2}
					Transparency={isOpen ? 0 : 0.25}
					ApplyStrokeMode={Enum.ApplyStrokeMode.Border}
				/>
				<uipadding
					PaddingLeft={new UDim(0, spacing.md)}
					PaddingRight={new UDim(0, spacing.md)}
				/>
				<uilistlayout
					FillDirection={Enum.FillDirection.Horizontal}
					HorizontalAlignment={Enum.HorizontalAlignment.Center}
					VerticalAlignment={Enum.VerticalAlignment.Center}
					SortOrder={Enum.SortOrder.LayoutOrder}
					Padding={new UDim(0, spacing.sm)}
				/>

				<frame
					key="IconWrap"
					Size={new UDim2(0, 18, 0, 18)}
					BackgroundTransparency={1}
					LayoutOrder={1}
				>
					<BookOpen
						Size={new UDim2(0, 18, 0, 18)}
						ImageColor3={contentColor}
						BackgroundTransparency={1}
					/>
				</frame>

				<textlabel
					key="Label"
					Size={new UDim2(0, 0, 1, 0)}
					AutomaticSize={Enum.AutomaticSize.X}
					BackgroundTransparency={1}
					Font={typography.fonts.bold}
					Text="Materi"
					TextColor3={contentColor}
					TextSize={typography.sizes.body}
					LayoutOrder={2}
				/>
			</textbutton>
		</screengui>
	);
}
