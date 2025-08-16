import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { colors } from '../theme/colors';

export default function SettingsScreen() {
	const settings = useAppStore((s) => s.settings);
	const saveSettings = useAppStore((s) => s.saveSettings);
	const loadSettings = useAppStore((s) => s.loadSettings);

	const [provider, setProvider] = useState(settings.provider);
	const [apiBaseUrl, setApiBaseUrl] = useState(settings.apiBaseUrl);
	const [apiKey, setApiKey] = useState(settings.apiKey);

	useEffect(() => {
		loadSettings();
	}, []);

	useEffect(() => {
		setProvider(settings.provider);
		setApiBaseUrl(settings.apiBaseUrl);
		setApiKey(settings.apiKey);
	}, [settings]);

	return (
		<View style={styles.container}>
			<Text style={styles.title}>Settings</Text>
			<Text style={styles.label}>AI Provider</Text>
			<View style={styles.row}>
				<Pressable accessibilityLabel="Use mock provider" onPress={() => setProvider('mock')} style={[styles.chip, provider === 'mock' && styles.chipActive]}>
					<Text style={styles.chipText}>mock</Text>
				</Pressable>
				<Pressable accessibilityLabel="Use openai provider" onPress={() => setProvider('openai')} style={[styles.chip, provider === 'openai' && styles.chipActive]}>
					<Text style={styles.chipText}>openai</Text>
				</Pressable>
				<Pressable accessibilityLabel="Use custom provider" onPress={() => setProvider('custom')} style={[styles.chip, provider === 'custom' && styles.chipActive]}>
					<Text style={styles.chipText}>custom</Text>
				</Pressable>
			</View>

			<Text style={styles.label}>API Base URL</Text>
			<TextInput
				accessibilityLabel="API Base URL"
				value={apiBaseUrl}
				onChangeText={setApiBaseUrl}
				placeholder="https://api.example.com"
				placeholderTextColor="#6b7280"
				style={styles.input}
			/>

			<Text style={styles.label}>API Key</Text>
			<TextInput
				accessibilityLabel="API Key"
				value={apiKey}
				onChangeText={setApiKey}
				placeholder="sk-..."
				placeholderTextColor="#6b7280"
				secureTextEntry
				style={styles.input}
			/>

			<Pressable
				accessibilityLabel="Save settings"
				onPress={() => saveSettings({ provider, apiBaseUrl, apiKey })}
				style={styles.save}
			>
				<Text style={{ color: '#fff', fontWeight: '600' }}>Save</Text>
			</Pressable>

			<Text style={styles.note}>API Key is stored securely with expo-secure-store.</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: colors.background, paddingTop: 64, paddingHorizontal: 16 },
	title: { color: colors.text, fontSize: 20, fontWeight: '700', marginBottom: 12 },
	label: { color: colors.text, marginTop: 16, marginBottom: 6 },
	row: { flexDirection: 'row', gap: 8 },
	chip: { paddingHorizontal: 10, paddingVertical: 8, backgroundColor: '#1f2937', borderRadius: 8 },
	chipActive: { backgroundColor: '#374151' },
	chipText: { color: colors.text },
	input: { backgroundColor: '#111827', color: colors.text, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8 },
	save: { marginTop: 20, backgroundColor: '#6366F1', alignSelf: 'flex-start', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10 },
	note: { color: colors.subtleText, marginTop: 12 },
});