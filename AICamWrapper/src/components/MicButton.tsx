import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { formatDurationMs } from '../utils/format';

type Props = {
	isRecording: boolean;
	durationMs: number;
	onToggle: () => void;
};

export default function MicButton({ isRecording, durationMs, onToggle }: Props) {
	return (
		<Pressable
			accessibilityLabel={isRecording ? 'Stop recording' : 'Start recording'}
			onPress={onToggle}
			style={({ pressed }) => [styles.container, pressed && { opacity: 0.8 }]}
			hitSlop={12}
		>
			<View style={[styles.dot, isRecording && styles.dotOn]} />
			<Text style={styles.label}>{isRecording ? `Recording ${formatDurationMs(durationMs)}` : 'Recording'}</Text>
		</Pressable>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
		paddingHorizontal: 12,
		paddingVertical: 10,
		borderRadius: 999,
		backgroundColor: '#1f2937',
	},
	dot: {
		width: 8,
		height: 8,
		borderRadius: 4,
		backgroundColor: '#6b7280',
	},
	dotOn: {
		backgroundColor: '#ef4444',
	},
	label: {
		color: colors.text,
		fontSize: 14,
	}
});