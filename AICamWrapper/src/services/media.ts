import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';

export async function pickImageAndCopy(): Promise<{ uri: string; filename: string } | null> {
	const result = await ImagePicker.launchImageLibraryAsync({
		mediaTypes: ImagePicker.MediaTypeOptions.Images,
		quality: 1,
	});
	if (result.canceled) return null;
	const asset = result.assets[0];
	const filename = `picked_${Date.now()}.jpg`;
	const dest = `${FileSystem.documentDirectory}${filename}`;
	await FileSystem.copyAsync({ from: asset.uri, to: dest });
	return { uri: dest, filename };
}