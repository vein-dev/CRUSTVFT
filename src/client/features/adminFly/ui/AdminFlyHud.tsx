import React, { useEffect, useState } from "@rbxts/react";
import { useAtom } from "@rbxts/react-charm";
import { useSpring } from "@rbxts/react-ripple";
import { colors, radii, spacing, springs, typography } from "client/ui/tokens";
import { adminFlyAtom } from "../adminFlyAtom";

/**
 * HUD indikator minimalis saat admin sedang dalam mode terbang
 */
export function AdminFlyHud(): React.ReactElement {
	const flyState = useAtom(adminFlyAtom);
	const isFlying = flyState.isFlying;

	const [isVisible, setIsVisible] = useState(false);
	const [opacityBinding, opacitySpring] = useSpring(0, springs.snappy);
	const [scaleBinding, scaleSpring] = useSpring(0.9, springs.bouncy);

	useEffect(() => {
		if (isFlying) {
			setIsVisible(true);
			opacitySpring.setGoal(1);
			scaleSpring.setGoal(1);
		} else {
			opacitySpring.setGoal(0);
			scaleSpring.setGoal(0.9);
			const thread = task.delay(0.2, () => {
				setIsVisible(false);
			});
			return () => task.cancel(thread);
		}
	}, [isFlying]);

	if (!isFlying && !isVisible) {
		return <React.Fragment />;
	}

	return (
		<screengui
			key="AdminFlyHud"
			ResetOnSpawn={false}
			IgnoreGuiInset={true}
			ZIndexBehavior={Enum.ZIndexBehavior.Sibling}
			DisplayOrder={50}
		>
			<canvasgroup
				key="AdminFlyPill"
				AnchorPoint={new Vector2(0.5, 0)}
				Position={new UDim2(0.5, 0, 0, 60)}
				Size={new UDim2(0, 320, 0, 48)}
				BackgroundColor3={colors.surface.card}
				BackgroundTransparency={opacityBinding.map((v: number) => 1 - v * 0.92)}
				GroupTransparency={opacityBinding.map((v: number) => 1 - v)}
				BorderSizePixel={0}
			>
				<uicorner CornerRadius={radii.md} />
				<uistroke
					Color={colors.stroke.strong}
					Thickness={1}
					Transparency={opacityBinding.map((v: number) => 1 - v * 0.8)}
				/>
				<uiscale Scale={scaleBinding} />
				<uipadding
					PaddingTop={new UDim(0, spacing.sm)}
					PaddingBottom={new UDim(0, spacing.sm)}
					PaddingLeft={new UDim(0, spacing.md)}
					PaddingRight={new UDim(0, spacing.md)}
				/>
				<uilistlayout
					FillDirection={Enum.FillDirection.Vertical}
					HorizontalAlignment={Enum.HorizontalAlignment.Center}
					VerticalAlignment={Enum.VerticalAlignment.Center}
					Padding={new UDim(0, 2)}
				/>

				{/* Header status */}
				<frame
					BackgroundTransparency={1}
					Size={new UDim2(1, 0, 0, 18)}
					BorderSizePixel={0}
				>
					<uilistlayout
						FillDirection={Enum.FillDirection.Horizontal}
						HorizontalAlignment={Enum.HorizontalAlignment.Center}
						VerticalAlignment={Enum.VerticalAlignment.Center}
						Padding={new UDim(0, 6)}
					/>
					{/* Status Dot */}
					<frame
						Size={new UDim2(0, 8, 0, 8)}
						BackgroundColor3={Color3.fromRGB(34, 197, 94)}
						BorderSizePixel={0}
					>
						<uicorner CornerRadius={radii.pill} />
					</frame>
					<textlabel
						Text="MODE TERBANG AKTIF"
						Font={typography.fonts.bold}
						TextSize={typography.sizes.body}
						TextColor3={colors.text.primary}
						BackgroundTransparency={1}
						AutomaticSize={Enum.AutomaticSize.XY}
					/>
				</frame>

				{/* Hint kontrol */}
				<textlabel
					Text="F: Turun/Mendarat • Shift: Cepat • Spasi: Naik • Q: Turun"
					Font={typography.fonts.regular}
					TextSize={typography.sizes.xs}
					TextColor3={colors.text.secondary}
					BackgroundTransparency={1}
					Size={new UDim2(1, 0, 0, 14)}
					TextTruncate={Enum.TextTruncate.AtEnd}
				/>
			</canvasgroup>
		</screengui>
	);
}
