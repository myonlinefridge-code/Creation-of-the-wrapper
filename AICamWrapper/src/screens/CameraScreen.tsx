import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, ActivityIndicator, Text } from 'react-native';
import { CameraView, Camera } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import CornerMarks from '../components/CornerMarks';
import ShutterButton from '../components/ShutterButton';
import MicButton from '../components/MicButton';
import HelpModal from '../components/HelpModal';
import BottomSheetResult from '../components/BottomSheetResult';
import IconButton from '../components/IconButton';
import GalleryButton from '../components/GalleryButton';
import { colors } from '../theme/colors';
import { useAppStore } from '../store/useAppStore';
import { takePhotoAndSave } from '../services/camera';
import { startRecording, stopRecording, RecordingSession } from '../services/audio';
import { pickImageAndCopy } from '../services/media';

export default function CameraScreen() {
	const navigation = useNavigation();
	const cameraRef = useRef<CameraView | null>(null);
	const [ready, setReady] = useState(false);
	const [helpOpen, setHelpOpen] = useState(false);
	const [recordSession, setRecordSession] = useState<RecordingSession | null>(null);
	const [recordDuration, setRecordDuration] = useState(0);

	const status = useAppStore((s) => s.status);
	const setStatus = useAppStore((s) => s.setStatus);
	const setResult = useAppStore((s) => s.setResult);
	const clearResult = useAppStore((s) => s.clearResult);
	const addHistory = useAppStore((s) => s.addHistory);
	const getAIClient = useAppStore((s) => s.getAIClient);
	const ui = useAppStore((s) => s.ui);
	const setLastMedia = useAppStore((s) => s.setLastMedia);
	const showToast = useAppStore((s) => s.showToast);

	useEffect(() => {
		(async () => {
			const cam = await Camera.requestCameraPermissionsAsync();
			const mic = await Camera.requestMicrophonePermissionsAsync();
			await MediaLibrary.requestPermissionsAsync();
			setReady(cam.status === 'granted' && mic.status === 'granted');
		})();
	}, []);

	useEffect(() => {
		let interval: any;
		if (recordSession) {
			interval = setInterval(() => setRecordDuration(Date.now() - recordSession.startTs), 200);
		}
		return () => interval && clearInterval(interval);
	}, [recordSession]);

	async function onCapture() {
		try {
			setStatus('CAPTURING');
			const photo = await takePhotoAndSave(cameraRef);
			setLastMedia({ type: 'photo', uri: photo.uri });
			setStatus('PROCESSING');
			const ai = await getAIClient();
			const result = await ai.analyzeImage(photo.uri);
			setResult(result.text);
		} catch (e: any) {
			showToast({ message: e?.message ?? 'Capture failed' });
			setStatus('IDLE');
		}
	}

	async function onPick() {
		try {
			const picked = await pickImageAndCopy();
			if (!picked) return;
			setLastMedia({ type: 'photo', uri: picked.uri });
			setStatus('PROCESSING');
			const ai = await getAIClient();
			const result = await ai.analyzeImage(picked.uri);
			setResult(result.text);
		} catch (e: any) {
			showToast({ message: e?.message ?? 'Pick failed' });
			setStatus('IDLE');
		}
	}

	async function onToggleRecord() {
		try {
			if (!recordSession) {
				setStatus('RECORDING');
				const session = await startRecording();
				setRecordSession(session);
				setRecordDuration(0);
			} else {
				const { uri } = await stopRecording(recordSession);
				setRecordSession(null);
				setLastMedia({ type: 'audio', uri });
				setStatus('PROCESSING');
				const ai = await getAIClient();
				const result = await ai.transcribeAudio(uri);
				setResult(result.text);
			}
		} catch (e: any) {
			showToast({ message: e?.message ?? 'Recording failed' });
			setStatus('IDLE');
		}
	}

	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<IconButton accessibilityLabel="Open menu" name="menu" onPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
				<IconButton accessibilityLabel="Help" name="help-circle" onPress={() => setHelpOpen(true)} />
			</View>
			<View style={styles.cameraWrap}>
				{ready ? (
					<CameraView style={StyleSheet.absoluteFill} ref={cameraRef} ratio="16:9" facing="back" />
				) : (
					<View style={[StyleSheet.absoluteFill, styles.cameraFallback]}>
						<Text style={{ color: colors.subtleText }}>Camera View</Text>
					</View>
				)}
				<CornerMarks />
				{status === 'PROCESSING' && (
					<View style={styles.processing}>
						<ActivityIndicator color="#fff" />
					</View>
				)}
			</View>
			<View style={styles.footer}>
				<View style={styles.left}>
					<MicButton isRecording={!!recordSession} durationMs={recordDuration} onToggle={onToggleRecord} />
				</View>
				<View style={styles.center}>
					<ShutterButton onPress={onCapture} />
				</View>
				<View style={styles.right}>
					<GalleryButton onPress={onPick} />
				</View>
			</View>
			<HelpModal visible={helpOpen} onClose={() => setHelpOpen(false)} />
			<BottomSheetResult
				visible={ui.resultSheetOpen}
				text={ui.resultText}
				onSave={() => {
					const last = useAppStore.getState().lastMedia || { type: 'photo', uri: 'unknown' };
					addHistory({ id: `${Date.now()}`, type: last.type, uri: last.uri, timestamp: Date.now(), resultText: ui.resultText });
					clearResult();
				}}
				onClose={() => clearResult()}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: colors.background },
	header: {
		position: 'absolute',
		top: 44,
		left: 16,
		right: 16,
		zIndex: 10,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	cameraWrap: { flex: 1 },
	cameraFallback: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#111827' },
	processing: { position: 'absolute', top: 16, right: 16 },
	footer: {
		position: 'absolute',
		left: 16,
		right: 16,
		bottom: 28,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	left: { flex: 1 },
	center: { flex: 1, alignItems: 'center' },
	right: { flex: 1, alignItems: 'flex-end' },
});