import React, { useEffect, useState } from "@rbxts/react";
import { useAtom } from "@rbxts/react-charm";
import { useSpring } from "@rbxts/react-ripple";
import { X } from "@nrbx/lucide";
import { Card, Button, IconButton } from "client/ui/components";
import { colors, radii, spacing, springs, typography } from "client/ui/tokens";
import { closeInspection, DEFAULT_QUESTION, inspectionAtom } from "../inspectionAtom";

export function ImageModal(): React.ReactElement {
	const inspection = useAtom(inspectionAtom);
	const isOpen = inspection.isOpen;
	const questionText = inspection.question || DEFAULT_QUESTION;

	const [isVisible, setIsVisible] = useState(false);

	// Spring animasi scale dan opacity
	const [scaleBinding, scaleSpring] = useSpring(0.85, springs.bouncy);
	const [opacityBinding, opacitySpring] = useSpring(0, springs.gentle);

	useEffect(() => {
		if (isOpen) {
			setIsVisible(true);
			scaleSpring.setGoal(1);
			opacitySpring.setGoal(1);
		} else {
			scaleSpring.setGoal(0.85);
			opacitySpring.setGoal(0);
			// Delay menyembunyikan GUI hingga transisi selesai
			const thread = task.delay(0.25, () => {
				setIsVisible(false);
			});
			return () => task.cancel(thread);
		}
	}, [isOpen]);

	if (!isOpen && !isVisible) {
		return <React.Fragment />;
	}

	return (
		<screengui
			key="InspectionGui"
			ResetOnSpawn={false}
			IgnoreGuiInset={true}
			ZIndexBehavior={Enum.ZIndexBehavior.Sibling}
			DisplayOrder={100}
		>
			{/* Backdrop Overlay */}
			<textbutton
				key="Backdrop"
				Size={new UDim2(1, 0, 1, 0)}
				Position={new UDim2(0, 0, 0, 0)}
				BackgroundColor3={Color3.fromRGB(0, 0, 0)}
				BackgroundTransparency={opacityBinding.map((v: number) => 1 - v * 0.65)}
				BorderSizePixel={0}
				Text=""
				AutoButtonColor={false}
				Active={true}
				Event={{
					Activated: () => closeInspection(),
				}}
			/>

			{/* Modal Container */}
			<frame
				key="ModalWrapper"
				Size={new UDim2(0.92, 0, 0.92, 0)}
				Position={new UDim2(0.5, 0, 0.5, 0)}
				AnchorPoint={new Vector2(0.5, 0.5)}
				BackgroundTransparency={1}
				BorderSizePixel={0}
				Active={true}
			>
					<uisizeconstraint
						MinSize={new Vector2(280, 280)}
						MaxSize={new Vector2(840, 680)}
					/>
					<uiscale Scale={scaleBinding} />

					<Card
						size={new UDim2(1, 0, 1, 0)}
						backgroundColor3={colors.surface.card}
						strokeColor3={colors.stroke.strong}
						strokeTransparency={0.2}
						padding={spacing.lg}
					>
						{/* Header bar */}
						<frame
							key="Header"
							Size={new UDim2(1, 0, 0, 36)}
							BackgroundTransparency={1}
							BorderSizePixel={0}
						>
							<textlabel
								key="Title"
								Size={new UDim2(1, -44, 1, 0)}
								Position={new UDim2(0, 0, 0, 0)}
								BackgroundTransparency={1}
								Font={typography.fonts.bold}
								Text={inspection.title}
								TextColor3={colors.text.primary}
								TextSize={typography.sizes.lg}
								TextXAlignment={Enum.TextXAlignment.Left}
								TextTruncate={Enum.TextTruncate.AtEnd}
							/>

							<IconButton
								key="CloseIconButton"
								icon={<X Size={new UDim2(0, 20, 0, 20)} ImageColor3={colors.text.secondary} />}
								size={36}
								variant="ghost"
								position={new UDim2(1, -36, 0, 0)}
								onClick={() => closeInspection()}
							/>
						</frame>

						{/* Scrollable Body: Image + Question Card */}
						<scrollingframe
							key="ScrollBody"
							Size={new UDim2(1, 0, 1, -92)}
							Position={new UDim2(0, 0, 0, 44)}
							CanvasSize={new UDim2(0, 0, 0, 0)}
							AutomaticCanvasSize={Enum.AutomaticSize.Y}
							ScrollBarThickness={4}
							ScrollBarImageColor3={colors.stroke.strong}
							BackgroundTransparency={1}
							BorderSizePixel={0}
						>
							<uilistlayout
								Padding={new UDim(0, spacing.md)}
								SortOrder={Enum.SortOrder.LayoutOrder}
								HorizontalAlignment={Enum.HorizontalAlignment.Center}
							/>

							{/* Image Container */}
							<frame
								key="ImageContainer"
								LayoutOrder={1}
								Size={new UDim2(1, 0, 0, 310)}
								BackgroundColor3={colors.surface.inset}
								BackgroundTransparency={0}
								BorderSizePixel={0}
								ClipsDescendants={true}
							>
								<uicorner CornerRadius={radii.md} />
								<uistroke
									Color={colors.stroke.subtle}
									Transparency={0.6}
									Thickness={1}
								/>

								{inspection.imageId !== "" && (
									<imagelabel
										key="MapImage"
										Size={new UDim2(1, -8, 1, -8)}
										Position={new UDim2(0.5, 0, 0.5, 0)}
										AnchorPoint={new Vector2(0.5, 0.5)}
										BackgroundTransparency={1}
										Image={inspection.imageId}
										ScaleType={Enum.ScaleType.Fit}
									/>
								)}
							</frame>

							{/* Question Container Box */}
							<frame
								key="QuestionBox"
								LayoutOrder={2}
								Size={new UDim2(1, 0, 0, 0)}
								AutomaticSize={Enum.AutomaticSize.Y}
								BackgroundColor3={colors.surface.inset}
								BackgroundTransparency={0}
								BorderSizePixel={0}
							>
								<uicorner CornerRadius={radii.md} />
								<uistroke
									Color={colors.stroke.strong}
									Transparency={0.3}
									Thickness={1}
								/>
								<uipadding
									PaddingTop={new UDim(0, spacing.md)}
									PaddingBottom={new UDim(0, spacing.md)}
									PaddingLeft={new UDim(0, spacing.lg)}
									PaddingRight={new UDim(0, spacing.lg)}
								/>
								<uilistlayout
									Padding={new UDim(0, 6)}
									SortOrder={Enum.SortOrder.LayoutOrder}
								/>

								<textlabel
									key="QuestionLabel"
									LayoutOrder={1}
									Size={new UDim2(1, 0, 0, 0)}
									AutomaticSize={Enum.AutomaticSize.Y}
									BackgroundTransparency={1}
									Font={typography.fonts.bold}
									Text={inspection.sectionLabel ?? "Materi & Pengamatan:"}
									TextColor3={colors.accent.primary}
									TextSize={typography.sizes.body}
									TextXAlignment={Enum.TextXAlignment.Left}
								/>

								<textlabel
									key="QuestionText"
									LayoutOrder={2}
									Size={new UDim2(1, 0, 0, 0)}
									AutomaticSize={Enum.AutomaticSize.Y}
									BackgroundTransparency={1}
									Font={typography.fonts.regular}
									Text={questionText}
									TextColor3={colors.palette.gray100}
									TextSize={typography.sizes.body}
									TextWrapped={true}
									LineHeight={1.2}
									TextXAlignment={Enum.TextXAlignment.Left}
									TextYAlignment={Enum.TextYAlignment.Top}
								/>
							</frame>
						</scrollingframe>

						{/* Footer Bar */}
						<frame
							key="Footer"
							Size={new UDim2(1, 0, 0, 38)}
							Position={new UDim2(0, 0, 1, -38)}
							BackgroundTransparency={1}
							BorderSizePixel={0}
						>
							<Button
								text="Tutup"
								variant="secondary"
								size={new UDim2(0, 120, 1, 0)}
								position={new UDim2(1, -120, 0, 0)}
								onClick={() => closeInspection()}
							/>
						</frame>
					</Card>
				</frame>
		</screengui>
	);
}
