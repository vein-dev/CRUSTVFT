import React, { useEffect, useState } from "@rbxts/react";
import { useAtom } from "@rbxts/react-charm";
import { useSpring } from "@rbxts/react-ripple";
import { colors, radii, spacing, springs, typography } from "client/ui/tokens";
import { earthquakeAtom, toggleReducedMotion } from "../earthquakeAtom";

export function EarthquakeSeismograph(): React.ReactElement {
	const quakeState = useAtom(earthquakeAtom);
	const { isActive, phase, currentIntensity, distanceToEpicentrum, mmiCategory, waveSample, reducedMotion } = quakeState;

	const [isVisible, setIsVisible] = useState(false);
	const [opacityBinding, opacitySpring] = useSpring(0, springs.snappy);
	const [scaleBinding, scaleSpring] = useSpring(0.92, springs.bouncy);

	useEffect(() => {
		if (isActive) {
			setIsVisible(true);
			opacitySpring.setGoal(1);
			scaleSpring.setGoal(1);
		} else {
			opacitySpring.setGoal(0);
			scaleSpring.setGoal(0.92);
			const thread = task.delay(0.35, () => {
				setIsVisible(false);
			});
			return () => task.cancel(thread);
		}
	}, [isActive]);

	if (!isVisible) {
		return <React.Fragment />;
	}

	const distanceMeters = math.floor(distanceToEpicentrum * 0.28); // 1 stud ~= 0.28 meter
	const phaseLabel =
		phase === "p_wave"
			? "Gelombang Primer (P-Wave)"
			: phase === "s_wave"
			? "Guncangan Utama (S-Wave)"
			: phase === "coda"
			? "Tremor Vulkanik (Coda)"
			: "Stabil";

	// Status warna aksen seismik berbasis intensitas
	const statusColor =
		currentIntensity > 0.6
			? colors.accent.danger
			: currentIntensity > 0.35
			? Color3.fromHex("#F59E0B") // Amber
			: Color3.fromHex("#38BDF8"); // Light blue

	// Posisi jarum seismograf (-1 s.d 1 dipetakan ke 0 s.d 1)
	const needleOffset = math.clamp((waveSample + 1) / 2, 0.05, 0.95);

	return (
		<screengui
			key="EarthquakeSeismographHud"
			ResetOnSpawn={false}
			IgnoreGuiInset={true}
			ZIndexBehavior={Enum.ZIndexBehavior.Sibling}
			DisplayOrder={45}
		>
			<canvasgroup
				key="SeismographContainer"
				AnchorPoint={new Vector2(0.5, 0)}
				Position={new UDim2(0.5, 0, 0, 56)}
				Size={new UDim2(0, 360, 0, 104)}
				BackgroundColor3={colors.surface.card}
				BackgroundTransparency={opacityBinding.map((v: number) => 1 - v * 0.94)}
				GroupTransparency={opacityBinding.map((v: number) => 1 - v)}
				BorderSizePixel={0}
			>
				<uicorner CornerRadius={radii.md} />
				<uistroke
					Color={statusColor}
					Thickness={1.5}
					Transparency={opacityBinding.map((v: number) => 1 - v * 0.85)}
				/>
				<uiscale Scale={scaleBinding} />
				<uipadding
					PaddingTop={new UDim(0, spacing.sm)}
					PaddingBottom={new UDim(0, spacing.sm)}
					PaddingLeft={new UDim(0, spacing.md)}
					PaddingRight={new UDim(0, spacing.md)}
				/>

				{/* Header Bar */}
				<frame
					key="Header"
					Size={new UDim2(1, 0, 0, 20)}
					BackgroundTransparency={1}
				>
					{/* Status Dot */}
					<frame
						key="StatusDot"
						Size={new UDim2(0, 8, 0, 8)}
						Position={new UDim2(0, 0, 0.5, -4)}
						BackgroundColor3={statusColor}
						BorderSizePixel={0}
					>
						<uicorner CornerRadius={new UDim(1, 0)} />
					</frame>

					{/* Title */}
					<textlabel
						key="Title"
						Position={new UDim2(0, 16, 0, 0)}
						Size={new UDim2(0.6, 0, 1, 0)}
						BackgroundTransparency={1}
						Text="SEISMOMETER VULKANIK"
						TextColor3={colors.text.primary}
						TextSize={typography.sizes.sm}
						Font={typography.fonts.bold}
						TextXAlignment={Enum.TextXAlignment.Left}
					/>

					{/* Distance Pill */}
					<textlabel
						key="Distance"
						AnchorPoint={new Vector2(1, 0)}
						Position={new UDim2(1, 0, 0, 0)}
						Size={new UDim2(0.4, 0, 1, 0)}
						BackgroundTransparency={1}
						Text={`Episentrum: ${distanceMeters}m`}
						TextColor3={colors.text.secondary}
						TextSize={typography.sizes.xs}
						Font={typography.fonts.regular}
						TextXAlignment={Enum.TextXAlignment.Right}
					/>
				</frame>

				{/* Waveform Visualizer Bar */}
				<frame
					key="WaveformTrack"
					Position={new UDim2(0, 0, 0, 28)}
					Size={new UDim2(1, 0, 0, 26)}
					BackgroundColor3={colors.surface.inset}
					BorderSizePixel={0}
				>
					<uicorner CornerRadius={radii.sm} />
					<uistroke Color={colors.stroke.subtle} Thickness={1} />

					{/* Garis Dasar Seismogram */}
					<frame
						key="Baseline"
						AnchorPoint={new Vector2(0, 0.5)}
						Position={new UDim2(0, 0, 0.5, 0)}
						Size={new UDim2(1, 0, 0, 1)}
						BackgroundColor3={colors.stroke.strong}
						BorderSizePixel={0}
					/>

					{/* Bar Amplitudo Realtime */}
					<frame
						key="AmplitudeBar"
						AnchorPoint={new Vector2(0.5, 0.5)}
						Position={new UDim2(0.5, 0, 0.5, 0)}
						Size={new UDim2(math.clamp(currentIntensity, 0.08, 1), 0, 0, 6)}
						BackgroundColor3={statusColor}
						BackgroundTransparency={0.15}
						BorderSizePixel={0}
					>
						<uicorner CornerRadius={new UDim(1, 0)} />
					</frame>

					{/* Jarum Seismograf */}
					<frame
						key="Needle"
						AnchorPoint={new Vector2(0.5, 0.5)}
						Position={new UDim2(needleOffset, 0, 0.5, 0)}
						Size={new UDim2(0, 3, 0, 20)}
						BackgroundColor3={colors.text.primary}
						BorderSizePixel={0}
					>
						<uicorner CornerRadius={new UDim(1, 0)} />
					</frame>
				</frame>

				{/* Footer Info: Phase & Reduced Motion Button */}
				<frame
					key="Footer"
					Position={new UDim2(0, 0, 0, 62)}
					Size={new UDim2(1, 0, 0, 22)}
					BackgroundTransparency={1}
				>
					<textlabel
						key="Phase"
						Size={new UDim2(0.7, 0, 1, 0)}
						BackgroundTransparency={1}
						Text={`${phaseLabel} (${mmiCategory})`}
						TextColor3={statusColor}
						TextSize={typography.sizes.xs}
						Font={typography.fonts.medium}
						TextXAlignment={Enum.TextXAlignment.Left}
						TextTruncate={Enum.TextTruncate.AtEnd}
					/>

					{/* Reduced Motion Toggle Button */}
					<textbutton
						key="ReducedMotionBtn"
						AnchorPoint={new Vector2(1, 0)}
						Position={new UDim2(1, 0, 0, 0)}
						Size={new UDim2(0.28, 0, 1, 0)}
						BackgroundColor3={reducedMotion ? colors.surface.elevated : colors.surface.inset}
						BackgroundTransparency={0.2}
						Text={reducedMotion ? "Guncangan: Min" : "Guncangan: Std"}
						TextColor3={reducedMotion ? colors.text.primary : colors.text.muted}
						TextSize={typography.sizes.xs}
						Font={typography.fonts.regular}
						BorderSizePixel={0}
						Event={{
							Activated: () => toggleReducedMotion(),
						}}
					>
						<uicorner CornerRadius={radii.sm} />
						<uistroke Color={colors.stroke.subtle} Thickness={1} />
					</textbutton>
				</frame>
			</canvasgroup>
		</screengui>
	);
}
