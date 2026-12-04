import React, { useEffect, useRef, useState } from "@rbxts/react";
import { useAtom } from "@rbxts/react-charm";
import { useSpring } from "@rbxts/react-ripple";
import { RotateCcw, X, ZoomIn, ZoomOut } from "@nrbx/lucide";
import { Card, Button, IconButton } from "client/ui/components";
import { colors, radii, spacing, springs, typography } from "client/ui/tokens";
import { closeModelInspection, modelInspectionAtom } from "../modelInspectionAtom";

const RunService = game.GetService("RunService");

export function ModelViewerModal(): React.ReactElement {
	const inspection = useAtom(modelInspectionAtom);
	const isOpen = inspection.isOpen;
	const targetModel = inspection.targetModel;

	const [isVisible, setIsVisible] = useState(false);
	const [autoRotate, setAutoRotate] = useState(true);
	const [viewport, setViewport] = useState<ViewportFrame | undefined>(undefined);

	// Springs untuk modal
	const [scaleBinding, scaleSpring] = useSpring(0.85, springs.bouncy);
	const [opacityBinding, opacitySpring] = useSpring(0, springs.gentle);

	// Refs untuk state kamera orbit
	const orbitState = useRef({
		yaw: 0.6,
		pitch: 0.38,
		distance: 10,
		baseDistance: 10,
		isDragging: false,
		lastPos: new Vector2(0, 0),
		autoRotate: true,
	});

	orbitState.current.autoRotate = autoRotate;

	// Lifecycle animasi modal
	useEffect(() => {
		if (isOpen) {
			setIsVisible(true);
			scaleSpring.setGoal(1);
			opacitySpring.setGoal(1);
		} else {
			scaleSpring.setGoal(0.85);
			opacitySpring.setGoal(0);
			const thread = task.delay(0.25, () => {
				setIsVisible(false);
			});
			return () => task.cancel(thread);
		}
	}, [isOpen]);

	// Setup 3D Viewport & Camera Orbit
	useEffect(() => {
		if (!isOpen || !targetModel || !viewport) return;

		viewport.ClearAllChildren();

		const worldModel = new Instance("WorldModel");
		worldModel.Parent = viewport;

		// Clone model dan hitung bounding box
		const cloned = targetModel.Clone();
		const [bbCf, bbSize] = cloned.GetBoundingBox();

		for (const desc of cloned.GetDescendants()) {
			if (desc.IsA("BasePart")) {
				desc.Anchored = true;
				desc.CanCollide = false;
				desc.CanTouch = false;
				desc.CanQuery = false;
			}
		}

		// Geser model agar titik tengah bounding box berada di (0, 0, 0)
		cloned.PivotTo(bbCf.Inverse().mul(cloned.GetPivot()));
		cloned.Parent = worldModel;

		// Ukuran ideal kamera
		const maxDim = math.max(bbSize.X, bbSize.Y, bbSize.Z, 1);
		const baseDist = maxDim * 1.55;

		orbitState.current.distance = baseDist;
		orbitState.current.baseDistance = baseDist;
		orbitState.current.yaw = 0.6;
		orbitState.current.pitch = 0.38;
		orbitState.current.isDragging = false;

		const camera = new Instance("Camera");
		camera.FieldOfView = 45;
		camera.Parent = viewport;
		viewport.CurrentCamera = camera;

		// Update orbit render step
		const renderConn = RunService.RenderStepped.Connect((dt: number) => {
			const s = orbitState.current;
			if (s.autoRotate && !s.isDragging) {
				s.yaw += dt * 0.45;
			}

			const camX = s.distance * math.sin(s.yaw) * math.cos(s.pitch);
			const camY = s.distance * math.sin(s.pitch);
			const camZ = s.distance * math.cos(s.yaw) * math.cos(s.pitch);

			camera.CFrame = CFrame.lookAt(new Vector3(camX, camY, camZ), Vector3.zero);
		});

		return () => {
			renderConn.Disconnect();
			viewport.ClearAllChildren();
		};
	}, [isOpen, targetModel, viewport]);

	if (!isOpen && !isVisible) {
		return <React.Fragment />;
	}

	const handleResetView = () => {
		const s = orbitState.current;
		s.yaw = 0.6;
		s.pitch = 0.38;
		s.distance = s.baseDistance;
	};

	const handleZoom = (inFactor: boolean) => {
		const s = orbitState.current;
		const delta = s.baseDistance * 0.18;
		s.distance = math.clamp(
			inFactor ? s.distance - delta : s.distance + delta,
			s.baseDistance * 0.45,
			s.baseDistance * 2.8,
		);
	};

	return (
		<screengui
			key="ModelInspectionGui"
			ResetOnSpawn={false}
			IgnoreGuiInset={true}
			ZIndexBehavior={Enum.ZIndexBehavior.Sibling}
			DisplayOrder={120}
		>
			{/* Backdrop Overlay - Murni visual dan pemblokir klik dunia 3D, TIDAK menutup pop up saat diklik/geser */}
			<frame
				key="Backdrop"
				Size={new UDim2(1, 0, 1, 0)}
				Position={new UDim2(0, 0, 0, 0)}
				BackgroundColor3={Color3.fromRGB(0, 0, 0)}
				BackgroundTransparency={opacityBinding.map((v: number) => 1 - v * 0.7)}
				BorderSizePixel={0}
				Active={true}
			/>

			{/* Modal Container */}
			<frame
				key="ModalWrapper"
				Size={new UDim2(0.92, 0, 0.92, 0)}
				Position={new UDim2(0.5, 0, 0.5, 0)}
				AnchorPoint={new Vector2(0.5, 0.5)}
				BackgroundTransparency={1}
				BorderSizePixel={0}
			>
				<uisizeconstraint
					MinSize={new Vector2(300, 320)}
					MaxSize={new Vector2(860, 680)}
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
						Size={new UDim2(1, 0, 0, 38)}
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

						{/* Tombol Close Silang [X] */}
						<IconButton
							key="CloseIconButton"
							icon={<X Size={new UDim2(0, 20, 0, 20)} ImageColor3={colors.text.secondary} />}
							size={36}
							variant="ghost"
							position={new UDim2(1, -36, 0, 0)}
							onClick={() => closeModelInspection()}
						/>
					</frame>

					{/* 3D Viewport Container */}
					<frame
						key="ViewportWrapper"
						Size={new UDim2(1, 0, 1, inspection.description ? -165 : -98)}
						Position={new UDim2(0, 0, 0, 46)}
						BackgroundColor3={colors.surface.inset}
						BackgroundTransparency={0}
						BorderSizePixel={0}
						ClipsDescendants={true}
					>
						<uicorner CornerRadius={radii.md} />
						<uistroke
							Color={colors.stroke.subtle}
							Transparency={0.5}
							Thickness={1}
						/>

						{/* ViewportFrame interaktif */}
						<viewportframe
							key="ModelViewport"
							ref={(rbx) => {
								if (rbx && rbx !== viewport) {
									setViewport(rbx);
								}
							}}
							Size={new UDim2(1, 0, 1, 0)}
							Position={new UDim2(0, 0, 0, 0)}
							BackgroundTransparency={1}
							LightColor={Color3.fromRGB(250, 250, 250)}
							LightDirection={new Vector3(-1, -1.8, -1.2)}
							Ambient={Color3.fromRGB(130, 130, 130)}
							Active={true}
							Event={{
								InputBegan: (rbx: Instance, input: InputObject) => {
									if (
										input.UserInputType === Enum.UserInputType.MouseButton1 ||
										input.UserInputType === Enum.UserInputType.Touch
									) {
										orbitState.current.isDragging = true;
										orbitState.current.lastPos = new Vector2(
											input.Position.X,
											input.Position.Y,
										);
									} else if (input.UserInputType === Enum.UserInputType.MouseWheel) {
										const s = orbitState.current;
										s.distance = math.clamp(
											s.distance - input.Position.Z * (s.baseDistance * 0.12),
											s.baseDistance * 0.45,
											s.baseDistance * 2.8,
										);
									}
								},
								InputChanged: (rbx: Instance, input: InputObject) => {
									if (
										orbitState.current.isDragging &&
										(input.UserInputType === Enum.UserInputType.MouseMovement ||
											input.UserInputType === Enum.UserInputType.Touch)
									) {
										const curPos = new Vector2(input.Position.X, input.Position.Y);
										const delta = curPos.sub(orbitState.current.lastPos);
										orbitState.current.yaw -= delta.X * 0.009;
										orbitState.current.pitch = math.clamp(
											orbitState.current.pitch + delta.Y * 0.009,
											-1.15,
											1.15,
										);
										orbitState.current.lastPos = curPos;
									}
								},
								InputEnded: (rbx: Instance, input: InputObject) => {
									if (
										input.UserInputType === Enum.UserInputType.MouseButton1 ||
										input.UserInputType === Enum.UserInputType.Touch
									) {
										orbitState.current.isDragging = false;
									}
								},
							}}
						/>

						{/* Petunjuk Kontrol Overlay (Badge di bawah viewport) */}
						<frame
							key="ControlsHint"
							Size={new UDim2(0, 0, 0, 26)}
							Position={new UDim2(0.5, 0, 1, -12)}
							AnchorPoint={new Vector2(0.5, 1)}
							BackgroundColor3={Color3.fromRGB(0, 0, 0)}
							BackgroundTransparency={0.45}
							BorderSizePixel={0}
							AutomaticSize={Enum.AutomaticSize.X}
						>
							<uicorner CornerRadius={radii.pill} />
							<uipadding
								PaddingLeft={new UDim(0, spacing.md)}
								PaddingRight={new UDim(0, spacing.md)}
							/>
							<textlabel
								key="HintText"
								Size={new UDim2(0, 0, 1, 0)}
								AutomaticSize={Enum.AutomaticSize.X}
								BackgroundTransparency={1}
								Font={typography.fonts.medium}
								Text="🖱️ Geser untuk memutar • Scroll / Tombol untuk zoom"
								TextColor3={colors.text.secondary}
								TextSize={typography.sizes.xs}
							/>
						</frame>

						{/* Toolbar Kontrol Interaktif di Kanan Atas Viewport */}
						<frame
							key="Toolbar"
							Size={new UDim2(0, 36, 0, 116)}
							Position={new UDim2(1, -12, 0, 12)}
							AnchorPoint={new Vector2(1, 0)}
							BackgroundTransparency={1}
							BorderSizePixel={0}
						>
							<uilistlayout
								Padding={new UDim(0, 4)}
								SortOrder={Enum.SortOrder.LayoutOrder}
								HorizontalAlignment={Enum.HorizontalAlignment.Center}
							/>

							<IconButton
								key="ZoomInBtn"
								layoutOrder={1}
								size={34}
								variant="default"
								icon={<ZoomIn Size={new UDim2(0, 18, 0, 18)} ImageColor3={colors.text.primary} />}
								onClick={() => handleZoom(true)}
							/>

							<IconButton
								key="ZoomOutBtn"
								layoutOrder={2}
								size={34}
								variant="default"
								icon={<ZoomOut Size={new UDim2(0, 18, 0, 18)} ImageColor3={colors.text.primary} />}
								onClick={() => handleZoom(false)}
							/>

							<IconButton
								key="ResetBtn"
								layoutOrder={3}
								size={34}
								variant={autoRotate ? "accent" : "default"}
								icon={
									<RotateCcw
										Size={new UDim2(0, 18, 0, 18)}
										ImageColor3={autoRotate ? colors.text.inverse : colors.text.primary}
									/>
								}
								onClick={() => {
									handleResetView();
									setAutoRotate(!autoRotate);
								}}
							/>
						</frame>
					</frame>

					{/* Deskripsi Model (Jika ada) */}
					{inspection.description !== undefined && inspection.description !== "" ? (
						<frame
							key="DescBox"
							Size={new UDim2(1, 0, 0, 62)}
							Position={new UDim2(0, 0, 1, -112)}
							BackgroundColor3={colors.surface.inset}
							BackgroundTransparency={0}
							BorderSizePixel={0}
						>
							<uicorner CornerRadius={radii.md} />
							<uistroke
								Color={colors.stroke.subtle}
								Transparency={0.6}
								Thickness={1}
							/>
							<uipadding
								PaddingTop={new UDim(0, spacing.sm)}
								PaddingBottom={new UDim(0, spacing.sm)}
								PaddingLeft={new UDim(0, spacing.md)}
								PaddingRight={new UDim(0, spacing.md)}
							/>
							<textlabel
								key="DescText"
								Size={new UDim2(1, 0, 1, 0)}
								BackgroundTransparency={1}
								Font={typography.fonts.regular}
								Text={inspection.description}
								TextColor3={colors.palette.gray300}
								TextSize={typography.sizes.sm}
								TextWrapped={true}
								TextXAlignment={Enum.TextXAlignment.Left}
								TextYAlignment={Enum.TextYAlignment.Center}
							/>
						</frame>
					) : undefined}

					{/* Footer Bar dengan Tombol Tutup Eksplisit */}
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
							onClick={() => closeModelInspection()}
						/>
					</frame>
				</Card>
			</frame>
		</screengui>
	);
}
