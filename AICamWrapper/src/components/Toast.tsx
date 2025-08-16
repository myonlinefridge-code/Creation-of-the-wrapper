import React, { useEffect } from 'react';
import { Animated, View, Text, Pressable, StyleSheet } from 'react-native';
import { useRef } from 'react';
import { colors } from '../theme/colors';
import { useAppStore } from '../store/useAppStore';

export default function Toast() {
	const toast = useAppStore((s) => s.ui.toast);
	const hideToast = useAppStore((s) => s.hideToast);
	const translateY = useRef(new Animated.Value(80)).current;

	useEffect(() => {
		if (toast) {
			Animated.spring(translateY, { toValue: 0, useNativeDriver: true }).start();
			const t = setTimeout(() => hideToast(), 3000);
			return () => clearTimeout(t);
		} else {
			Animated.spring(translateY, { toValue: 80, useNativeDriver: true }).start();
		}
	}, [toast]);

	if (!toast) return null;

	return (
		<Animated.View style={[styles.container, { transform: [{ translateY }] }]}> 
			<Text style={styles.text}>{toast.message}</Text>
			{toast.actionLabel && (
				<Pressable accessibilityLabel={toast.actionLabel} onPress={toast.onActionPress} style={styles.action}>
					<Text style={styles.actionText}>{toast.actionLabel}</Text>
				</Pressable>
			)}
		</Animated.View>
	);
}

const styles = StyleSheet.create({
	container: {
		position: 'absolute',
		left: 16,
		right: 16,
		bottom: 24,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingHorizontal: 14,
		paddingVertical: 10,
		backgroundColor: '#111827',
		borderWidth: 1,
		borderColor: colors.border,
		borderRadius: 10,
		zIndex: 50,
	},
	text: { color: colors.text },
	action: { marginLeft: 12, paddingHorizontal: 8, paddingVertical: 6, backgroundColor: '#374151', borderRadius: 8 },
	actionText: { color: colors.text, fontWeight: '600' },
});