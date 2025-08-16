import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export type IconName = React.ComponentProps<typeof Ionicons>['name'];

type Props = {
	name: IconName;
	onPress: () => void;
	accessibilityLabel: string;
};

export default function IconButton({ name, onPress, accessibilityLabel }: Props) {
	return (
		<Pressable
			accessibilityLabel={accessibilityLabel}
			onPress={onPress}
			style={({ pressed }) => [styles.btn, pressed && { opacity: 0.8 }]}
			hitSlop={12}
		>
			<Ionicons name={name} size={22} color="#fff" />
		</Pressable>
	);
}

const styles = StyleSheet.create({
	btn: {
		width: 36,
		height: 36,
		borderRadius: 18,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: 'rgba(255,255,255,0.12)',
	}
});