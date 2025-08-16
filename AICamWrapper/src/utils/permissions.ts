import { Camera } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';
import { Audio } from 'expo-av';

export type PermissionKind = 'camera' | 'microphone' | 'media';

export async function requestCameraPermission(): Promise<boolean> {
	const { status } = await Camera.requestCameraPermissionsAsync();
	return status === 'granted';
}

export async function requestMicrophonePermission(): Promise<boolean> {
	const { status } = await Audio.requestPermissionsAsync();
	return status === 'granted';
}

export async function requestMediaPermission(): Promise<boolean> {
	const { status } = await MediaLibrary.requestPermissionsAsync();
	return status === 'granted';
}

export async function getAllPermissions(): Promise<Record<PermissionKind, boolean>> {
	const [cam, mic, med] = await Promise.all([
		Camera.getCameraPermissionsAsync(),
		Audio.getPermissionsAsync(),
		MediaLibrary.getPermissionsAsync(),
	]);
	return {
		camera: cam.status === 'granted',
		microphone: mic.status === 'granted',
		media: med.status === 'granted',
	};
}