import { vi } from 'vitest';

// Mock react-native to avoid Flow/metro specific file parsing
vi.mock('react-native', () => {
	return {
		Platform: { OS: 'test' },
		StyleSheet: { create: (s: any) => s },
		View: (props: any) => null,
		Text: (props: any) => null,
	};
});

// In-memory AsyncStorage mock
const memStore = new Map<string, string>();
vi.mock('@react-native-async-storage/async-storage', () => {
	return {
		default: {
			setItem: async (k: string, v: string) => {
				memStore.set(k, v);
			},
			getItem: async (k: string) => memStore.get(k) ?? null,
			removeItem: async (k: string) => {
				memStore.delete(k);
			},
			clear: async () => {
				memStore.clear();
			},
		},
	};
});

// SecureStore mock
vi.mock('expo-secure-store', () => {
	let secure: Record<string, string> = {};
	return {
		setItemAsync: async (k: string, v: string) => {
			secure[k] = v;
		},
		getItemAsync: async (k: string) => secure[k] ?? null,
	};
});

// Constants mock to provide extra env
vi.mock('expo-constants', () => {
	return {
		expoConfig: { extra: { AI_PROVIDER: 'mock', API_BASE_URL: '', API_KEY: '' } },
	};
});