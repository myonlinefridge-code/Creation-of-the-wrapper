import React, { useMemo, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Share } from 'react-native';
import BottomSheet, { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import * as Clipboard from 'expo-clipboard';
import { colors } from '../theme/colors';

type Props = {
	visible: boolean;
	text: string;
	onSave: () => void;
	onClose: () => void;
};

export default function BottomSheetResult({ visible, text, onSave, onClose }: Props) {
	const sheetRef = useRef<BottomSheet>(null);
	const snapPoints = useMemo(() => ['25%', '50%', '80%'], []);

	return (
		<View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
			{visible && (
				<BottomSheet
					ref={sheetRef}
					index={1}
					snapPoints={snapPoints}
					enablePanDownToClose
					onClose={onClose}
					backgroundStyle={{ backgroundColor: colors.surface }}
				>
					<BottomSheetScrollView style={{ padding: 16 }}>
						<Text style={styles.title}>AI Result</Text>
						<Text style={styles.body}>{text}</Text>
					</BottomSheetScrollView>
					<View style={styles.actions}>
						<Pressable accessibilityLabel="Copy result" onPress={() => Clipboard.setStringAsync(text)} style={styles.button}>
							<Text style={styles.buttonText}>Copy</Text>
						</Pressable>
						<Pressable accessibilityLabel="Share" onPress={() => Share.share({ message: text })} style={styles.button}>
							<Text style={styles.buttonText}>Share</Text>
						</Pressable>
						<Pressable accessibilityLabel="Save to history" onPress={onSave} style={[styles.button, styles.primary]}>
							<Text style={[styles.buttonText, styles.primaryText]}>Save to History</Text>
						</Pressable>
					</View>
				</BottomSheet>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	title: { color: colors.text, fontSize: 16, fontWeight: '600', marginBottom: 8 },
	body: { color: colors.subtleText, fontSize: 14 },
	actions: { flexDirection: 'row', gap: 12, padding: 12, justifyContent: 'flex-end' },
	button: {
		paddingHorizontal: 14,
		paddingVertical: 10,
		borderRadius: 10,
		backgroundColor: '#374151',
	},
	buttonText: { color: colors.text },
	primary: { backgroundColor: '#6366F1' },
	primaryText: { color: '#fff' },
});