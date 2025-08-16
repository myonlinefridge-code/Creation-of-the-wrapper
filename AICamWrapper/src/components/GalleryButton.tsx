import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function GalleryButton({ onPress }: { onPress: () => void }) {
	return (
		<Pressable accessibilityLabel="Open gallery" onPress={onPress} style={styles.btn} hitSlop={12}>
			<Ionicons name="images-outline" size={22} color="#fff" />
		</Pressable>
	);
}

const styles = StyleSheet.create({
	btn: {
		paddingHorizontal: 12,
		paddingVertical: 10,
		borderRadius: 999,
		backgroundColor: '#1f2937',
	}
});