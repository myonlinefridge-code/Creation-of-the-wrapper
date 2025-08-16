import { Audio } from 'expo-av';
import type { Recording as RecordingClass } from 'expo-av/build/Audio/Recording';
import * as FileSystem from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';

export type RecordingSession = {
	recording: RecordingClass;
	startTs: number;
};

export async function startRecording(): Promise<RecordingSession> {
	await Audio.setAudioModeAsync({ allowsRecordingIOS: true, playsInSilentModeIOS: true });
	const { recording } = await Audio.Recording.createAsync(
		Audio.RecordingOptionsPresets.HIGH_QUALITY
	);
	return { recording, startTs: Date.now() };
}

export async function stopRecording(session: RecordingSession): Promise<{ uri: string; durationMs: number }> {
	await session.recording.stopAndUnloadAsync();
	const uri = session.recording.getURI();
	if (!uri) throw new Error('No recording URI');
	const filename = `audio_${Date.now()}.m4a`;
	const dest = `${FileSystem.documentDirectory}${filename}`;
	await FileSystem.copyAsync({ from: uri, to: dest });
	try {
		await MediaLibrary.saveToLibraryAsync(dest);
	} catch {}
	return { uri: dest, durationMs: Date.now() - session.startTs };
}