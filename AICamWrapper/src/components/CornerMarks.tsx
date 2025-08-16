import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export default function CornerMarks() {
	return (
		<View accessible accessibilityLabel="Framing overlay" style={styles.container} pointerEvents="none">
			<View style={[styles.corner, styles.tl]} />
			<View style={[styles.corner, styles.tr]} />
			<View style={[styles.corner, styles.bl]} />
			<View style={[styles.corner, styles.br]} />
		</View>
	);
}

const SIZE = 28;
const THICK = 2;

const styles = StyleSheet.create({
	container: {
		position: 'absolute',
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
	},
	corner: {
		position: 'absolute',
		width: SIZE,
		height: SIZE,
		borderColor: colors.primary,
	},
	tl: {
		top: 24,
		left: 24,
		borderLeftWidth: THICK,
		borderTopWidth: THICK,
	},
	tr: {
		top: 24,
		right: 24,
		borderRightWidth: THICK,
		borderTopWidth: THICK,
	},
	bl: {
		bottom: 24,
		left: 24,
		borderLeftWidth: THICK,
		borderBottomWidth: THICK,
	},
	br: {
		bottom: 24,
		right: 24,
		borderRightWidth: THICK,
		borderBottomWidth: THICK,
	},
});