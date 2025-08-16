import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';

type Props = { onPress: () => void };

export default function ShutterButton({ onPress }: Props) {
	return (
		<Pressable
			accessibilityLabel="Capture photo"
			onPress={async () => {
				await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
				onPress();
			}}
			style={({ pressed }) => [styles.button, pressed && { opacity: 0.8 }]}
			hitSlop={12}
		>
			<View style={styles.inner} />
		</Pressable>
	);
}

const SIZE = 72;

const styles = StyleSheet.create({
	button: {
		width: SIZE,
		height: SIZE,
		borderRadius: SIZE / 2,
		borderWidth: 4,
		borderColor: '#fff',
		alignItems: 'center',
		justifyContent: 'center',
	},
	inner: {
		width: SIZE - 18,
		height: SIZE - 18,
		borderRadius: (SIZE - 18) / 2,
		backgroundColor: '#fff',
	},
});