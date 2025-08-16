import React from 'react';
import { Modal, View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

type Props = {
	visible: boolean;
	onClose: () => void;
};

export default function HelpModal({ visible, onClose }: Props) {
	return (
		<Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
			<View style={styles.backdrop}>
				<View style={styles.sheet}>
					<Text style={styles.title}>Help</Text>
					<Text style={styles.text}>- Capture: take a photo to analyze with AI.</Text>
					<Text style={styles.text}>- Recording: toggle audio recording for transcription.</Text>
					<Text style={styles.text}>- Gallery: pick an image for AI analysis.</Text>
					<Pressable accessibilityLabel="Close help" onPress={onClose} style={styles.close}>
						<Text style={styles.closeText}>Close</Text>
					</Pressable>
				</View>
			</View>
		</Modal>
	);
}

const styles = StyleSheet.create({
	backdrop: {
		flex: 1,
		backgroundColor: 'rgba(0,0,0,0.7)',
		justifyContent: 'center',
		alignItems: 'center',
	},
	sheet: {
		width: '86%',
		backgroundColor: colors.surface,
		borderRadius: 16,
		padding: 16,
		borderWidth: 1,
		borderColor: colors.border,
	},
	title: { color: colors.text, fontSize: 18, fontWeight: '600', marginBottom: 8 },
	text: { color: colors.subtleText, fontSize: 14, marginBottom: 6 },
	close: {
		alignSelf: 'flex-end',
		marginTop: 8,
		paddingHorizontal: 12,
		paddingVertical: 8,
		backgroundColor: '#374151',
		borderRadius: 8,
	},
	closeText: { color: colors.text },
});