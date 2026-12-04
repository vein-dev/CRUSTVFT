import React, { useEffect, useState } from "@rbxts/react";
import { useAtom } from "@rbxts/react-charm";
import { useSpring } from "@rbxts/react-ripple";
import { BookOpen, Eye, X } from "@nrbx/lucide";
import { Button, Card, IconButton } from "client/ui/components";
import { colors, radii, spacing, springs, typography } from "client/ui/tokens";
import {
	closeLearningMaterial,
	learningMaterialAtom,
	nextLearningTopic,
	prevLearningTopic,
	selectLearningTopic,
	selectLearningZone,
} from "../learningMaterialAtom";
import { LEARNING_ZONES, TOTAL_LEARNING_TOPICS } from "../learningMaterialData";

export function LearningMaterialModal(): React.ReactElement {
	const state = useAtom(learningMaterialAtom);
	const isOpen = state.isOpen;

	const [isVisible, setIsVisible] = useState(false);
	const [scaleBinding, scaleSpring] = useSpring(0.9, springs.bouncy);
	const [opacityBinding, opacitySpring] = useSpring(0, springs.gentle);

	useEffect(() => {
		if (isOpen) {
			setIsVisible(true);
			scaleSpring.setGoal(1);
			opacitySpring.setGoal(1);
		} else {
			scaleSpring.setGoal(0.9);
			opacitySpring.setGoal(0);
			const thread = task.delay(0.25, () => {
				setIsVisible(false);
			});
			return () => task.cancel(thread);
		}
	}, [isOpen]);

	if (!isOpen && !isVisible) {
		return <React.Fragment />;
	}

	const zone = LEARNING_ZONES[state.selectedZoneIndex] ?? LEARNING_ZONES[0];
	const topic = zone.topics[state.selectedTopicIndex] ?? zone.topics[0];

	let globalIndex = state.selectedTopicIndex + 1;
	for (let i = 0; i < state.selectedZoneIndex; i++) {
		globalIndex += LEARNING_ZONES[i].topics.size();
	}

	const isFirst = state.selectedZoneIndex <= 0 && state.selectedTopicIndex <= 0;
	const isLast =
		state.selectedZoneIndex >= LEARNING_ZONES.size() - 1 &&
		state.selectedTopicIndex >= zone.topics.size() - 1;

	return (
		<screengui
			key="LearningMaterialGui"
			ResetOnSpawn={false}
			IgnoreGuiInset={true}
			ZIndexBehavior={Enum.ZIndexBehavior.Sibling}
			DisplayOrder={90}
		>
			{/* Backdrop Overlay */}
			<textbutton
				key="Backdrop"
				Size={new UDim2(1, 0, 1, 0)}
				Position={new UDim2(0, 0, 0, 0)}
				BackgroundColor3={Color3.fromRGB(0, 0, 0)}
				BackgroundTransparency={opacityBinding.map((v: number) => 1 - v * 0.62)}
				BorderSizePixel={0}
				Text=""
				AutoButtonColor={false}
				Active={true}
				Event={{
					Activated: () => closeLearningMaterial(),
				}}
			/>

			{/* Modal Container */}
			<frame
				key="ModalWrapper"
				Size={new UDim2(0.92, 0, 0.9, 0)}
				Position={new UDim2(0.5, 0, 0.5, 0)}
				AnchorPoint={new Vector2(0.5, 0.5)}
				BackgroundTransparency={1}
				BorderSizePixel={0}
				Active={true}
			>
				<uisizeconstraint
					MinSize={new Vector2(300, 360)}
					MaxSize={new Vector2(860, 660)}
				/>
				<uiscale Scale={scaleBinding} />

				<Card
					size={new UDim2(1, 0, 1, 0)}
					backgroundColor3={colors.surface.card}
					strokeColor3={colors.stroke.strong}
					strokeTransparency={0.2}
					padding={spacing.lg}
				>
					{/* Header */}
					<frame
						key="Header"
						Size={new UDim2(1, 0, 0, 44)}
						BackgroundTransparency={1}
						BorderSizePixel={0}
					>
						<frame
							key="BadgeIcon"
							Size={new UDim2(0, 38, 0, 38)}
							Position={new UDim2(0, 0, 0.5, 0)}
							AnchorPoint={new Vector2(0, 0.5)}
							BackgroundColor3={colors.surface.inset}
							BorderSizePixel={0}
						>
							<uicorner CornerRadius={radii.pill} />
							<uistroke Color={colors.stroke.subtle} Thickness={1} />
							<frame
								Size={new UDim2(0, 20, 0, 20)}
								Position={new UDim2(0.5, 0, 0.5, 0)}
								AnchorPoint={new Vector2(0.5, 0.5)}
								BackgroundTransparency={1}
							>
								<BookOpen
									Size={new UDim2(0, 20, 0, 20)}
									ImageColor3={colors.accent.primary}
									BackgroundTransparency={1}
								/>
							</frame>
						</frame>

						<frame
							key="HeaderText"
							Size={new UDim2(1, -92, 1, 0)}
							Position={new UDim2(0, 48, 0, 0)}
							BackgroundTransparency={1}
						>
							<uilistlayout
								FillDirection={Enum.FillDirection.Vertical}
								VerticalAlignment={Enum.VerticalAlignment.Center}
								SortOrder={Enum.SortOrder.LayoutOrder}
								Padding={new UDim(0, 2)}
							/>
							<textlabel
								key="PanelTitle"
								Size={new UDim2(1, 0, 0, 20)}
								BackgroundTransparency={1}
								Font={typography.fonts.bold}
								Text="Panel Materi Vulkanisme"
								TextColor3={colors.text.primary}
								TextSize={typography.sizes.md}
								TextXAlignment={Enum.TextXAlignment.Left}
								TextTruncate={Enum.TextTruncate.AtEnd}
								LayoutOrder={1}
							/>
							<textlabel
								key="SubTitle"
								Size={new UDim2(1, 0, 0, 15)}
								BackgroundTransparency={1}
								Font={typography.fonts.regular}
								Text={`${zone.code} • ${zone.name} • Materi ${globalIndex} dari ${TOTAL_LEARNING_TOPICS}`}
								TextColor3={colors.accent.info}
								TextSize={typography.sizes.xs}
								TextXAlignment={Enum.TextXAlignment.Left}
								TextTruncate={Enum.TextTruncate.AtEnd}
								LayoutOrder={2}
							/>
						</frame>

						<frame
							key="CloseWrap"
							Size={new UDim2(0, 36, 0, 36)}
							Position={new UDim2(1, 0, 0.5, 0)}
							AnchorPoint={new Vector2(1, 0.5)}
							BackgroundTransparency={1}
						>
							<IconButton
								key="CloseIconButton"
								icon={
									<X
										Size={new UDim2(0, 18, 0, 18)}
										ImageColor3={colors.text.secondary}
										BackgroundTransparency={1}
									/>
								}
								variant="ghost"
								size={36}
								onClick={() => closeLearningMaterial()}
							/>
						</frame>
					</frame>

					{/* Row 1: Zone Tabs (4 Zona) */}
					<scrollingframe
						key="ZoneTabs"
						Size={new UDim2(1, 0, 0, 32)}
						Position={new UDim2(0, 0, 0, 48)}
						BackgroundTransparency={1}
						BorderSizePixel={0}
						CanvasSize={new UDim2(0, 0, 0, 0)}
						AutomaticCanvasSize={Enum.AutomaticSize.X}
						ScrollingDirection={Enum.ScrollingDirection.X}
						ScrollBarThickness={2}
						ScrollBarImageColor3={colors.stroke.strong}
					>
						<uilistlayout
							FillDirection={Enum.FillDirection.Horizontal}
							HorizontalAlignment={Enum.HorizontalAlignment.Left}
							VerticalAlignment={Enum.VerticalAlignment.Center}
							SortOrder={Enum.SortOrder.LayoutOrder}
							Padding={new UDim(0, spacing.xs)}
						/>

						{LEARNING_ZONES.map((z, zi) => {
							const isZoneSelected = state.selectedZoneIndex === zi;
							return (
								<textbutton
									key={`ZoneTab_${z.id}`}
									Size={new UDim2(0, 0, 0, 28)}
									AutomaticSize={Enum.AutomaticSize.X}
									BackgroundColor3={isZoneSelected ? colors.surface.elevated : colors.surface.inset}
									BorderSizePixel={0}
									Text=""
									AutoButtonColor={false}
									LayoutOrder={zi + 1}
									Event={{
										Activated: () => selectLearningZone(zi),
									}}
								>
									<uicorner CornerRadius={radii.sm} />
									<uistroke
										Color={isZoneSelected ? colors.accent.primary : colors.stroke.subtle}
										Thickness={isZoneSelected ? 1.5 : 1}
										ApplyStrokeMode={Enum.ApplyStrokeMode.Border}
									/>
									<uipadding
										PaddingLeft={new UDim(0, spacing.md)}
										PaddingRight={new UDim(0, spacing.md)}
									/>
									<textlabel
										Size={new UDim2(0, 0, 1, 0)}
										AutomaticSize={Enum.AutomaticSize.X}
										BackgroundTransparency={1}
										Font={typography.fonts.bold}
										Text={z.shortName}
										TextColor3={isZoneSelected ? colors.text.primary : colors.text.secondary}
										TextSize={typography.sizes.xs}
									/>
								</textbutton>
							);
						})}
					</scrollingframe>

					{/* Row 2: Topic Selector Bar (4 Materi dalam Zona aktif) */}
					<scrollingframe
						key="TopicTabs"
						Size={new UDim2(1, 0, 0, 32)}
						Position={new UDim2(0, 0, 0, 84)}
						BackgroundTransparency={1}
						BorderSizePixel={0}
						CanvasSize={new UDim2(0, 0, 0, 0)}
						AutomaticCanvasSize={Enum.AutomaticSize.X}
						ScrollingDirection={Enum.ScrollingDirection.X}
						ScrollBarThickness={2}
						ScrollBarImageColor3={colors.stroke.strong}
					>
						<uilistlayout
							FillDirection={Enum.FillDirection.Horizontal}
							HorizontalAlignment={Enum.HorizontalAlignment.Left}
							VerticalAlignment={Enum.VerticalAlignment.Center}
							SortOrder={Enum.SortOrder.LayoutOrder}
							Padding={new UDim(0, spacing.xs)}
						/>

						{zone.topics.map((item, idx) => {
							const isSelected = state.selectedTopicIndex === idx;
							return (
								<textbutton
									key={`TopicTab_${item.id}`}
									Size={new UDim2(0, 0, 0, 26)}
									AutomaticSize={Enum.AutomaticSize.X}
									BackgroundColor3={isSelected ? colors.accent.primary : colors.surface.inset}
									BorderSizePixel={0}
									Text=""
									AutoButtonColor={false}
									LayoutOrder={idx + 1}
									Event={{
										Activated: () => selectLearningTopic(idx),
									}}
								>
									<uicorner CornerRadius={radii.sm} />
									<uistroke
										Color={isSelected ? colors.accent.primary : colors.stroke.subtle}
										Thickness={1}
										ApplyStrokeMode={Enum.ApplyStrokeMode.Border}
									/>
									<uipadding
										PaddingLeft={new UDim(0, spacing.md)}
										PaddingRight={new UDim(0, spacing.md)}
									/>
									<textlabel
										Size={new UDim2(0, 0, 1, 0)}
										AutomaticSize={Enum.AutomaticSize.X}
										BackgroundTransparency={1}
										Font={typography.fonts.bold}
										Text={item.code}
										TextColor3={isSelected ? colors.text.inverse : colors.text.secondary}
										TextSize={typography.sizes.xs}
									/>
								</textbutton>
							);
						})}
					</scrollingframe>

					{/* Divider */}
					<frame
						key="Divider"
						Size={new UDim2(1, 0, 0, 1)}
						Position={new UDim2(0, 0, 0, 122)}
						BackgroundColor3={colors.stroke.subtle}
						BorderSizePixel={0}
					/>

					{/* Scrollable Content Body */}
					<scrollingframe
						key="BodyScroll"
						Size={new UDim2(1, 0, 1, -180)}
						Position={new UDim2(0, 0, 0, 130)}
						BackgroundTransparency={1}
						BorderSizePixel={0}
						CanvasSize={new UDim2(0, 0, 0, 0)}
						AutomaticCanvasSize={Enum.AutomaticSize.Y}
						ScrollBarThickness={4}
						ScrollBarImageColor3={colors.stroke.strong}
					>
						<uilistlayout
							FillDirection={Enum.FillDirection.Vertical}
							SortOrder={Enum.SortOrder.LayoutOrder}
							Padding={new UDim(0, spacing.md)}
						/>

						{/* Topic Header Row */}
						<frame
							key="TopicHeader"
							Size={new UDim2(1, 0, 0, 0)}
							AutomaticSize={Enum.AutomaticSize.Y}
							BackgroundTransparency={1}
							LayoutOrder={1}
						>
							<uilistlayout
								FillDirection={Enum.FillDirection.Vertical}
								SortOrder={Enum.SortOrder.LayoutOrder}
								Padding={new UDim(0, 4)}
							/>

							<textlabel
								key="TopicCode"
								Size={new UDim2(1, 0, 0, 16)}
								BackgroundTransparency={1}
								Font={typography.fonts.bold}
								Text={topic.pptRef !== undefined ? `${topic.code} • ${topic.pptRef}` : topic.code}
								TextColor3={colors.accent.info}
								TextSize={typography.sizes.xs}
								TextXAlignment={Enum.TextXAlignment.Left}
								LayoutOrder={1}
							/>

							<textlabel
								key="TopicTitle"
								Size={new UDim2(1, 0, 0, 0)}
								AutomaticSize={Enum.AutomaticSize.Y}
								BackgroundTransparency={1}
								Font={typography.fonts.bold}
								Text={topic.title}
								TextColor3={colors.text.primary}
								TextSize={typography.sizes.lg}
								TextWrapped={true}
								TextXAlignment={Enum.TextXAlignment.Left}
								LayoutOrder={2}
							/>
						</frame>

						{/* Topic Illustration Image */}
						{topic.imageId !== undefined && topic.imageId !== "" && (
							<frame
								key="ImageContainer"
								Size={new UDim2(1, 0, 0, 240)}
								BackgroundColor3={colors.surface.inset}
								BorderSizePixel={0}
								ClipsDescendants={true}
								LayoutOrder={2}
							>
								<uicorner CornerRadius={radii.md} />
								<uistroke Color={colors.stroke.subtle} Thickness={1} />
								<imagelabel
									key="TopicImage"
									Size={new UDim2(1, -12, 1, -12)}
									Position={new UDim2(0.5, 0, 0.5, 0)}
									AnchorPoint={new Vector2(0.5, 0.5)}
									BackgroundTransparency={1}
									Image={topic.imageId}
									ScaleType={Enum.ScaleType.Fit}
								/>
							</frame>
						)}

						{/* Main Material Card */}
						<frame
							key="MaterialBox"
							Size={new UDim2(1, 0, 0, 0)}
							AutomaticSize={Enum.AutomaticSize.Y}
							BackgroundColor3={colors.surface.inset}
							BorderSizePixel={0}
							LayoutOrder={3}
						>
							<uicorner CornerRadius={radii.md} />
							<uistroke Color={colors.stroke.subtle} Thickness={1} />
							<uipadding
								PaddingTop={new UDim(0, spacing.lg)}
								PaddingBottom={new UDim(0, spacing.lg)}
								PaddingLeft={new UDim(0, spacing.lg)}
								PaddingRight={new UDim(0, spacing.lg)}
							/>

							<textlabel
								key="MaterialText"
								Size={new UDim2(1, 0, 0, 0)}
								AutomaticSize={Enum.AutomaticSize.Y}
								BackgroundTransparency={1}
								Font={typography.fonts.regular}
								Text={topic.body}
								TextColor3={colors.text.primary}
								TextSize={typography.sizes.md}
								TextWrapped={true}
								TextXAlignment={Enum.TextXAlignment.Left}
								TextYAlignment={Enum.TextYAlignment.Top}
								LineHeight={1.45}
							/>
						</frame>

						{/* Illustration Guide Callout */}
						{topic.illustrationNote !== undefined && (
							<frame
								key="IllustrationBox"
								Size={new UDim2(1, 0, 0, 0)}
								AutomaticSize={Enum.AutomaticSize.Y}
								BackgroundColor3={colors.surface.elevated}
								BorderSizePixel={0}
								LayoutOrder={4}
							>
								<uicorner CornerRadius={radii.md} />
								<uistroke
									Color={colors.accent.primary}
									Thickness={1.2}
									Transparency={0.45}
								/>
								<uipadding
									PaddingTop={new UDim(0, spacing.md)}
									PaddingBottom={new UDim(0, spacing.md)}
									PaddingLeft={new UDim(0, spacing.lg)}
									PaddingRight={new UDim(0, spacing.lg)}
								/>
								<uilistlayout
									FillDirection={Enum.FillDirection.Vertical}
									SortOrder={Enum.SortOrder.LayoutOrder}
									Padding={new UDim(0, spacing.xs)}
								/>

								<frame
									key="IllustHeader"
									Size={new UDim2(1, 0, 0, 20)}
									BackgroundTransparency={1}
									LayoutOrder={1}
								>
									<frame
										Size={new UDim2(0, 18, 0, 18)}
										Position={new UDim2(0, 0, 0.5, 0)}
										AnchorPoint={new Vector2(0, 0.5)}
										BackgroundTransparency={1}
									>
										<Eye
											Size={new UDim2(0, 16, 0, 16)}
											ImageColor3={colors.accent.primary}
											BackgroundTransparency={1}
										/>
									</frame>
									<textlabel
										Size={new UDim2(1, -24, 1, 0)}
										Position={new UDim2(0, 24, 0, 0)}
										BackgroundTransparency={1}
										Font={typography.fonts.bold}
										Text="ILUSTRASI & ACUAN VISUAL"
										TextColor3={colors.accent.primary}
										TextSize={typography.sizes.xs}
										TextXAlignment={Enum.TextXAlignment.Left}
									/>
								</frame>

								<textlabel
									key="IllustText"
									Size={new UDim2(1, 0, 0, 0)}
									AutomaticSize={Enum.AutomaticSize.Y}
									BackgroundTransparency={1}
									Font={typography.fonts.regular}
									Text={topic.illustrationNote}
									TextColor3={colors.palette.gray100}
									TextSize={typography.sizes.body}
									TextWrapped={true}
									TextXAlignment={Enum.TextXAlignment.Left}
									LineHeight={1.35}
									LayoutOrder={2}
								/>
							</frame>
						)}
					</scrollingframe>

					{/* Footer Actions */}
					<frame
						key="Footer"
						Size={new UDim2(1, 0, 0, 44)}
						Position={new UDim2(0, 0, 1, -44)}
						BackgroundTransparency={1}
					>
						<uilistlayout
							FillDirection={Enum.FillDirection.Horizontal}
							HorizontalAlignment={Enum.HorizontalAlignment.Right}
							VerticalAlignment={Enum.VerticalAlignment.Center}
							SortOrder={Enum.SortOrder.LayoutOrder}
							Padding={new UDim(0, spacing.sm)}
						/>

						{!isFirst && (
							<Button
								text="Sebelumnya"
								variant="secondary"
								size={new UDim2(0, 110, 0, 38)}
								layoutOrder={1}
								onClick={() => prevLearningTopic()}
							/>
						)}

						<Button
							text={isLast ? "Selesai" : "Lanjut"}
							variant="primary"
							size={new UDim2(0, 120, 0, 38)}
							layoutOrder={2}
							onClick={() => {
								if (isLast) {
									closeLearningMaterial();
								} else {
									nextLearningTopic();
								}
							}}
						/>

						<Button
							text="Tutup"
							variant="subtle"
							size={new UDim2(0, 86, 0, 38)}
							layoutOrder={3}
							onClick={() => closeLearningMaterial()}
						/>
					</frame>
				</Card>
			</frame>
		</screengui>
	);
}
