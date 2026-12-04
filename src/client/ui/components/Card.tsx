import React from "@rbxts/react";
import { colors, radii, spacing } from "client/ui/tokens";

export interface CardProps {
	size?: UDim2;
	position?: UDim2;
	anchorPoint?: Vector2;
	backgroundColor3?: Color3;
	backgroundTransparency?: number;
	cornerRadius?: UDim;
	strokeColor3?: Color3;
	strokeTransparency?: number;
	padding?: number;
	layoutOrder?: number;
	zIndex?: number;
	clipsDescendants?: boolean;
	visible?: boolean;
	children?: React.ReactNode;
}

/**
 * Komponen container matte dark untuk panel, modal, dan section UI.
 * Dilengkapi dengan UICorner, UIStroke halus, dan UIPadding standar.
 */
export function Card({
	size = new UDim2(1, 0, 1, 0),
	position,
	anchorPoint,
	backgroundColor3 = colors.surface.card,
	backgroundTransparency = 0,
	cornerRadius = radii.lg,
	strokeColor3 = colors.stroke.subtle,
	strokeTransparency = 0.5,
	padding = spacing.lg,
	layoutOrder,
	zIndex = 1,
	clipsDescendants = false,
	visible = true,
	children,
}: CardProps) {
	return (
		<frame
			Size={size}
			Position={position}
			AnchorPoint={anchorPoint}
			BackgroundColor3={backgroundColor3}
			BackgroundTransparency={backgroundTransparency}
			BorderSizePixel={0}
			LayoutOrder={layoutOrder}
			ZIndex={zIndex}
			ClipsDescendants={clipsDescendants}
			Visible={visible}
		>
			<uicorner CornerRadius={cornerRadius} />
			<uistroke
				Color={strokeColor3}
				Transparency={strokeTransparency}
				Thickness={1}
				ApplyStrokeMode={Enum.ApplyStrokeMode.Border}
			/>
			{padding > 0 && (
				<uipadding
					PaddingTop={new UDim(0, padding)}
					PaddingBottom={new UDim(0, padding)}
					PaddingLeft={new UDim(0, padding)}
					PaddingRight={new UDim(0, padding)}
				/>
			)}
			{children}
		</frame>
	);
}
