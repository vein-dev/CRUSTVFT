import React, { useEffect, useState } from "@rbxts/react";
import { useAtom } from "@rbxts/react-charm";
import { useSpring } from "@rbxts/react-ripple";
import { X, Sprout, Eye, BookOpen, ChevronRight, ChevronLeft } from "@nrbx/lucide";
import { Card, Button, IconButton } from "client/ui/components";
import { colors, radii, spacing, springs, typography } from "client/ui/tokens";
import {
	closeNpcDialogue,
	goToStep,
	nextDialogueStep,
	npcDialogueAtom,
	prevDialogueStep,
	toggleViewMode,
} from "../npcDialogueAtom";
import { getNpcDialogue } from "../npcDialogueData";

export function NpcDialogueModal(): React.ReactElement {
	const state = useAtom(npcDialogueAtom);
	const isOpen = state.isOpen;

	const [isVisible, setIsVisible] = useState(false);

	const [scaleBinding, scaleSpring] = useSpring(0.88, springs.bouncy);
	const [opacityBinding, opacitySpring] = useSpring(0, springs.gentle);

	useEffect(() => {
		if (isOpen) {
			setIsVisible(true);
			scaleSpring.setGoal(1);
			opacitySpring.setGoal(1);
		} else {
			scaleSpring.setGoal(0.88);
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

	const activeData = getNpcDialogue(state.activeNpcId);
	const currentStepData = activeData.steps[state.currentStep] ?? activeData.steps[0];
	const isLastStep = state.currentStep >= activeData.steps.size() - 1;

	return (
		<screengui
			key="NpcDialogueGui"
			ResetOnSpawn={false}
			IgnoreGuiInset={true}
			ZIndexBehavior={Enum.ZIndexBehavior.Sibling}
			DisplayOrder={95}
		>
			{/* Backdrop Overlay */}
			<textbutton
				key="Backdrop"
				Size={new UDim2(1, 0, 1, 0)}
				Position={new UDim2(0, 0, 0, 0)}
				BackgroundColor3={Color3.fromRGB(0, 0, 0)}
				BackgroundTransparency={opacityBinding.map((v: number) => 1 - v * 0.6)}
				BorderSizePixel={0}
				Text=""
				AutoButtonColor={false}
				Active={true}
				Event={{
					Activated: () => closeNpcDialogue(),
				}}
			/>

			{/* Dialog Container */}
			<frame
				key="DialogueWrapper"
				Size={new UDim2(0.92, 0, 0.88, 0)}
				Position={new UDim2(0.5, 0, 0.5, 0)}
				AnchorPoint={new Vector2(0.5, 0.5)}
				BackgroundTransparency={1}
				BorderSizePixel={0}
				Active={true}
			>
					<uisizeconstraint
						MinSize={new Vector2(300, 340)}
						MaxSize={new Vector2(760, 520)}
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
							Size={new UDim2(1, 0, 0, 48)}
							BackgroundTransparency={1}
							BorderSizePixel={0}
						>
							{/* NPC Avatar Icon */}
							<frame
								key="Avatar"
								Size={new UDim2(0, 40, 0, 40)}
								Position={new UDim2(0, 0, 0.5, 0)}
								AnchorPoint={new Vector2(0, 0.5)}
								BackgroundColor3={colors.surface.inset}
								BorderSizePixel={0}
							>
								<uicorner CornerRadius={radii.pill} />
								<uistroke Color={colors.stroke.subtle} Thickness={1} />
								<frame
									Size={new UDim2(0, 22, 0, 22)}
									Position={new UDim2(0.5, 0, 0.5, 0)}
									AnchorPoint={new Vector2(0.5, 0.5)}
									BackgroundTransparency={1}
								>
									<Sprout
										Size={new UDim2(0, 22, 0, 22)}
										ImageColor3={colors.accent.primary}
										BackgroundTransparency={1}
									/>
								</frame>
							</frame>

							{/* NPC Info text */}
							<frame
								key="NpcInfo"
								Size={new UDim2(1, -96, 1, 0)}
								Position={new UDim2(0, 50, 0, 0)}
								BackgroundTransparency={1}
							>
								<uilistlayout
									FillDirection={Enum.FillDirection.Vertical}
									VerticalAlignment={Enum.VerticalAlignment.Center}
									SortOrder={Enum.SortOrder.LayoutOrder}
									Padding={new UDim(0, 2)}
								/>
								<textlabel
									key="Name"
									Size={new UDim2(1, 0, 0, 20)}
									BackgroundTransparency={1}
									Font={typography.fonts.bold}
									Text={activeData.speakerName}
									TextColor3={colors.text.primary}
									TextSize={typography.sizes.md}
									TextXAlignment={Enum.TextXAlignment.Left}
									LayoutOrder={1}
								/>
								<textlabel
									key="Role"
									Size={new UDim2(1, 0, 0, 16)}
									BackgroundTransparency={1}
									Font={typography.fonts.regular}
									Text={activeData.mainTitle}
									TextColor3={colors.accent.info}
									TextSize={typography.sizes.xs}
									TextXAlignment={Enum.TextXAlignment.Left}
									TextTruncate={Enum.TextTruncate.AtEnd}
									LayoutOrder={2}
								/>
							</frame>

							{/* Close Button */}
							<frame
								key="CloseWrap"
								Size={new UDim2(0, 36, 0, 36)}
								Position={new UDim2(1, 0, 0.5, 0)}
								AnchorPoint={new Vector2(1, 0.5)}
								BackgroundTransparency={1}
							>
								<IconButton
									icon={
										<X
											Size={new UDim2(0, 18, 0, 18)}
											ImageColor3={colors.text.secondary}
											BackgroundTransparency={1}
										/>
									}
									variant="ghost"
									size={36}
									onClick={() => closeNpcDialogue()}
								/>
							</frame>
						</frame>

						{/* Sub-bar / Step pagination pills */}
						<frame
							key="SubBar"
							Size={new UDim2(1, 0, 0, 32)}
							Position={new UDim2(0, 0, 0, 54)}
							BackgroundTransparency={1}
						>
							<uilistlayout
								FillDirection={Enum.FillDirection.Horizontal}
								HorizontalAlignment={Enum.HorizontalAlignment.Left}
								VerticalAlignment={Enum.VerticalAlignment.Center}
								SortOrder={Enum.SortOrder.LayoutOrder}
								Padding={new UDim(0, spacing.xs)}
							/>

							{/* Step Indicator Pills */}
							{activeData.steps.map((step, idx) => {
								const isCurrent = state.viewMode === "step" && state.currentStep === idx;
								return (
									<textbutton
										key={`StepPill_${idx}`}
										Size={new UDim2(0, 28, 0, 26)}
										BackgroundColor3={isCurrent ? colors.accent.primary : colors.surface.inset}
										BorderSizePixel={0}
										Text=""
										AutoButtonColor={false}
										LayoutOrder={idx + 1}
										Event={{
											Activated: () => goToStep(idx),
										}}
									>
										<uicorner CornerRadius={radii.sm} />
										<uistroke
											Color={isCurrent ? colors.accent.primary : colors.stroke.subtle}
											Thickness={1}
										/>
										<textlabel
											Size={new UDim2(1, 0, 1, 0)}
											BackgroundTransparency={1}
											Font={typography.fonts.bold}
											Text={tostring(idx + 1)}
											TextColor3={isCurrent ? colors.text.inverse : colors.text.secondary}
											TextSize={12}
										/>
									</textbutton>
								);
							})}

							{/* Pill Tag */}
							<frame
								key="TagLabel"
								Size={new UDim2(1, -260, 1, 0)}
								BackgroundTransparency={1}
								LayoutOrder={10}
							>
								<uipadding PaddingLeft={new UDim(0, spacing.sm)} />
								<textlabel
									Size={new UDim2(1, 0, 1, 0)}
									BackgroundTransparency={1}
									Font={typography.fonts.bold}
									Text={
										state.viewMode === "step"
											? `${currentStepData.tag.upper()} • BAGIAN ${state.currentStep + 1} DARI ${activeData.steps.size()}`
											: `TEKS LENGKAP • ${activeData.speakerName.upper()}`
									}
									TextColor3={colors.accent.info}
									TextSize={11}
									TextXAlignment={Enum.TextXAlignment.Left}
									TextTruncate={Enum.TextTruncate.AtEnd}
								/>
							</frame>

							{/* Toggle View Mode Button */}
							<textbutton
								key="ToggleViewBtn"
								Size={new UDim2(0, 120, 0, 26)}
								BackgroundColor3={colors.surface.inset}
								BorderSizePixel={0}
								Text=""
								AutoButtonColor={false}
								LayoutOrder={20}
								Event={{
									Activated: () => toggleViewMode(),
								}}
							>
								<uicorner CornerRadius={radii.sm} />
								<uistroke Color={colors.stroke.subtle} Thickness={1} />
								<textlabel
									Size={new UDim2(1, 0, 1, 0)}
									BackgroundTransparency={1}
									Font={typography.fonts.regular}
									Text={state.viewMode === "step" ? "Lihat Semua" : "Per Bagian"}
									TextColor3={colors.text.secondary}
									TextSize={11}
								/>
							</textbutton>
						</frame>

						{/* Divider */}
						<frame
							key="Divider"
							Size={new UDim2(1, 0, 0, 1)}
							Position={new UDim2(0, 0, 0, 92)}
							BackgroundColor3={colors.stroke.subtle}
							BorderSizePixel={0}
						/>

						{/* Content Area */}
						<frame
							key="Body"
							Size={new UDim2(1, 0, 1, -150)}
							Position={new UDim2(0, 0, 0, 100)}
							BackgroundTransparency={1}
						>
							{/* MODE 1: STEP-BY-STEP */}
							{state.viewMode === "step" && (
								<frame key="StepView" Size={new UDim2(1, 0, 1, 0)} BackgroundTransparency={1}>
									<uilistlayout
										FillDirection={Enum.FillDirection.Vertical}
										SortOrder={Enum.SortOrder.LayoutOrder}
										Padding={new UDim(0, spacing.sm)}
									/>

									{/* Step Title Header */}
									<frame
										key="StepHeader"
										Size={new UDim2(1, 0, 0, 22)}
										BackgroundTransparency={1}
										LayoutOrder={1}
									>
										<textlabel
											Size={new UDim2(1, 0, 1, 0)}
											BackgroundTransparency={1}
											Font={typography.fonts.bold}
											Text={currentStepData.title}
											TextColor3={colors.text.primary}
											TextSize={typography.sizes.sm}
											TextXAlignment={Enum.TextXAlignment.Left}
										/>
									</frame>

									{/* Dialogue Bubble */}
									<frame
										key="Bubble"
										Size={new UDim2(1, 0, 1, -30)}
										BackgroundColor3={
											currentStepData.isCallout
												? colors.surface.elevated
												: colors.surface.inset
										}
										BorderSizePixel={0}
										LayoutOrder={2}
									>
										<uicorner CornerRadius={radii.md} />
										<uistroke
											Color={
												currentStepData.isCallout
													? colors.accent.primary
													: colors.stroke.subtle
											}
											Thickness={currentStepData.isCallout ? 1.5 : 1}
											Transparency={currentStepData.isCallout ? 0.3 : 0}
										/>
										<uipadding
											PaddingTop={new UDim(0, spacing.lg)}
											PaddingBottom={new UDim(0, spacing.lg)}
											PaddingLeft={new UDim(0, spacing.lg)}
											PaddingRight={new UDim(0, spacing.lg)}
										/>

										<scrollingframe
											Size={new UDim2(1, 0, 1, 0)}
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
												Padding={new UDim(0, spacing.sm)}
											/>

											{currentStepData.isCallout && (
												<frame
													key="CalloutHeader"
													Size={new UDim2(1, 0, 0, 24)}
													BackgroundTransparency={1}
													LayoutOrder={1}
												>
													<frame
														Size={new UDim2(0, 20, 0, 20)}
														Position={new UDim2(0, 0, 0.5, 0)}
														AnchorPoint={new Vector2(0, 0.5)}
														BackgroundTransparency={1}
													>
														<Eye
															Size={new UDim2(0, 18, 0, 18)}
															ImageColor3={colors.accent.primary}
															BackgroundTransparency={1}
														/>
													</frame>
													<textlabel
														Size={new UDim2(1, -26, 1, 0)}
														Position={new UDim2(0, 26, 0, 0)}
														BackgroundTransparency={1}
														Font={typography.fonts.bold}
														Text={currentStepData.calloutHeader ?? "PETUNJUK PENGAMATAN"}
														TextColor3={colors.accent.primary}
														TextSize={12}
														TextXAlignment={Enum.TextXAlignment.Left}
													/>
												</frame>
											)}

											<textlabel
												key="Text"
												Size={new UDim2(1, -6, 0, 0)}
												AutomaticSize={Enum.AutomaticSize.Y}
												BackgroundTransparency={1}
												Font={
													currentStepData.isCallout
														? typography.fonts.bold
														: typography.fonts.regular
												}
												Text={currentStepData.text}
												TextColor3={colors.text.primary}
												TextSize={typography.sizes.md}
												TextWrapped={true}
												TextXAlignment={Enum.TextXAlignment.Left}
												TextYAlignment={Enum.TextYAlignment.Top}
												LineHeight={1.45}
												LayoutOrder={2}
											/>
										</scrollingframe>
									</frame>
								</frame>
							)}

							{/* MODE 2: FULL TEXT */}
							{state.viewMode === "full" && (
								<scrollingframe
									key="FullTextView"
									Size={new UDim2(1, 0, 1, 0)}
									BackgroundColor3={colors.surface.inset}
									BorderSizePixel={0}
									CanvasSize={new UDim2(0, 0, 0, 0)}
									AutomaticCanvasSize={Enum.AutomaticSize.Y}
									ScrollBarThickness={4}
									ScrollBarImageColor3={colors.stroke.strong}
								>
									<uicorner CornerRadius={radii.md} />
									<uistroke Color={colors.stroke.subtle} Thickness={1} />
									<uipadding
										PaddingTop={new UDim(0, spacing.lg)}
										PaddingBottom={new UDim(0, spacing.lg)}
										PaddingLeft={new UDim(0, spacing.lg)}
										PaddingRight={new UDim(0, spacing.lg)}
									/>
									<uilistlayout
										FillDirection={Enum.FillDirection.Vertical}
										SortOrder={Enum.SortOrder.LayoutOrder}
										Padding={new UDim(0, spacing.md)}
									/>

									<textlabel
										key="FullTitle"
										Size={new UDim2(1, 0, 0, 24)}
										BackgroundTransparency={1}
										Font={typography.fonts.bold}
										Text={activeData.mainTitle}
										TextColor3={colors.text.primary}
										TextSize={typography.sizes.md}
										TextXAlignment={Enum.TextXAlignment.Left}
										LayoutOrder={1}
									/>

									{activeData.steps.map((step, idx) => {
										if (step.isCallout) {
											return (
												<frame
													key={`FullStep_${idx}`}
													Size={new UDim2(1, 0, 0, 0)}
													AutomaticSize={Enum.AutomaticSize.Y}
													BackgroundColor3={colors.surface.elevated}
													BorderSizePixel={0}
													LayoutOrder={idx + 2}
												>
													<uicorner CornerRadius={radii.sm} />
													<uistroke Color={colors.accent.primary} Thickness={1} />
													<uipadding
														PaddingTop={new UDim(0, spacing.md)}
														PaddingBottom={new UDim(0, spacing.md)}
														PaddingLeft={new UDim(0, spacing.md)}
														PaddingRight={new UDim(0, spacing.md)}
													/>
													<uilistlayout
														FillDirection={Enum.FillDirection.Vertical}
														SortOrder={Enum.SortOrder.LayoutOrder}
														Padding={new UDim(0, spacing.xs)}
													/>
													<textlabel
														Size={new UDim2(1, 0, 0, 18)}
														BackgroundTransparency={1}
														Font={typography.fonts.bold}
														Text={step.title}
														TextColor3={colors.accent.primary}
														TextSize={typography.sizes.sm}
														TextXAlignment={Enum.TextXAlignment.Left}
														LayoutOrder={1}
													/>
													<textlabel
														Size={new UDim2(1, 0, 0, 0)}
														AutomaticSize={Enum.AutomaticSize.Y}
														BackgroundTransparency={1}
														Font={typography.fonts.regular}
														Text={step.text}
														TextColor3={colors.text.primary}
														TextSize={typography.sizes.sm}
														TextWrapped={true}
														TextXAlignment={Enum.TextXAlignment.Left}
														LineHeight={1.4}
														LayoutOrder={2}
													/>
												</frame>
											);
										}

										return (
											<frame
												key={`FullStep_${idx}`}
												Size={new UDim2(1, 0, 0, 0)}
												AutomaticSize={Enum.AutomaticSize.Y}
												BackgroundTransparency={1}
												BorderSizePixel={0}
												LayoutOrder={idx + 2}
											>
												<uilistlayout
													FillDirection={Enum.FillDirection.Vertical}
													SortOrder={Enum.SortOrder.LayoutOrder}
													Padding={new UDim(0, 4)}
												/>
												<textlabel
													key="StepTitle"
													Size={new UDim2(1, 0, 0, 18)}
													BackgroundTransparency={1}
													Font={typography.fonts.bold}
													Text={`${idx + 1}. ${step.title}`}
													TextColor3={colors.accent.info}
													TextSize={typography.sizes.xs}
													TextXAlignment={Enum.TextXAlignment.Left}
													LayoutOrder={1}
												/>
												<textlabel
													key="StepText"
													Size={new UDim2(1, 0, 0, 0)}
													AutomaticSize={Enum.AutomaticSize.Y}
													BackgroundTransparency={1}
													Font={typography.fonts.regular}
													Text={step.text}
													TextColor3={colors.text.secondary}
													TextSize={typography.sizes.sm}
													TextWrapped={true}
													TextXAlignment={Enum.TextXAlignment.Left}
													LineHeight={1.45}
													LayoutOrder={2}
												/>
											</frame>
										);
									})}
								</scrollingframe>
							)}
						</frame>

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

							{state.viewMode === "step" && (
								<React.Fragment>
									{state.currentStep > 0 && (
										<Button
											text="Sebelumnya"
											variant="secondary"
											size={new UDim2(0, 110, 0, 38)}
											layoutOrder={1}
											onClick={() => prevDialogueStep()}
										/>
									)}

									<Button
										text={isLastStep ? "Selesai" : "Lanjut"}
										variant="primary"
										size={new UDim2(0, 130, 0, 38)}
										layoutOrder={2}
										onClick={() => {
											if (isLastStep) {
												closeNpcDialogue();
											} else {
												nextDialogueStep();
											}
										}}
									/>

									<Button
										text="Tutup"
										variant="subtle"
										size={new UDim2(0, 90, 0, 38)}
										layoutOrder={3}
										onClick={() => closeNpcDialogue()}
									/>
								</React.Fragment>
							)}

							{state.viewMode === "full" && (
								<React.Fragment>
									<Button
										text="Mode Per Bagian"
										variant="secondary"
										size={new UDim2(0, 140, 0, 38)}
										layoutOrder={1}
										onClick={() => toggleViewMode()}
									/>
									<Button
										text="Tutup Dialog"
										variant="primary"
										size={new UDim2(0, 120, 0, 38)}
										layoutOrder={2}
										onClick={() => closeNpcDialogue()}
									/>
								</React.Fragment>
							)}
						</frame>
					</Card>
				</frame>
		</screengui>
	);
}
