import type CameraView from 'expo-camera/build/CameraView';
import type { MutableRefObject } from 'react';
import * as FileSystem from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';

export async function takePhotoAndSave(cameraRef: MutableRefObject<CameraView | null>) {
	if (!cameraRef.current) throw new Error('Camera not ready');
	const photo = await cameraRef.current.takePictureAsync({ quality: 1, skipProcessing: true });
	const filename = `photo_${Date.now()}.jpg`;
	const dest = `${FileSystem.documentDirectory}${filename}`;
	await FileSystem.copyAsync({ from: photo.uri, to: dest });
	try {
		await MediaLibrary.saveToLibraryAsync(dest);
	} catch {}
	return { uri: dest, width: photo.width, height: photo.height };
}