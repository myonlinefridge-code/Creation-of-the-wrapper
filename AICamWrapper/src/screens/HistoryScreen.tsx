import React, { useEffect } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { colors } from '../theme/colors';
import { formatDateTime } from '../utils/format';

export default function HistoryScreen() {
	const history = useAppStore((s) => s.history);
	const loadHistory = useAppStore((s) => s.loadHistory);
	const removeHistory = useAppStore((s) => s.removeHistory);

	useEffect(() => {
		loadHistory();
	}, []);

	return (
		<View style={styles.container}>
			<Text style={styles.title}>History</Text>
			<FlatList
				data={history}
				keyExtractor={(item) => item.id}
				renderItem={({ item }) => (
					<View style={styles.row}>
						<View style={{ flex: 1 }}>
							<Text style={styles.rowTitle}>{item.type.toUpperCase()} · {formatDateTime(item.timestamp)}</Text>
							<Text numberOfLines={1} style={styles.rowSubtitle}>{item.resultText ?? item.uri}</Text>
						</View>
						<Pressable accessibilityLabel="Delete" onPress={() => removeHistory(item.id)} style={styles.delete}>
							<Text style={{ color: '#fff' }}>Delete</Text>
						</Pressable>
					</View>
				)}
				ListEmptyComponent={<Text style={styles.empty}>No history yet</Text>}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: colors.background, paddingTop: 64, paddingHorizontal: 16 },
	title: { color: colors.text, fontSize: 20, fontWeight: '700', marginBottom: 12 },
	row: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 12,
		paddingVertical: 12,
		borderBottomWidth: 1,
		borderBottomColor: colors.border,
	},
	rowTitle: { color: colors.text, fontSize: 14, marginBottom: 4 },
	rowSubtitle: { color: colors.subtleText, fontSize: 12 },
	delete: { paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#ef4444', borderRadius: 8 },
	empty: { color: colors.subtleText, textAlign: 'center', marginTop: 24 },
});