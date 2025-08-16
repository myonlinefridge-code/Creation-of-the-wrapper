import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import Constants from 'expo-constants';
import { AIProvider, createAIClient } from '../ai/aiClient';

export type AppStateStatus = 'IDLE' | 'CAPTURING' | 'RECORDING' | 'PROCESSING' | 'SHOW_RESULT';

export type HistoryItem = {
	id: string;
	type: 'photo' | 'audio';
	uri: string;
	timestamp: number;
	filename?: string;
	resultText?: string;
};

export type Settings = {
	provider: AIProvider;
	apiBaseUrl: string;
	apiKey: string;
};

export type UIState = {
	resultSheetOpen: boolean;
	resultText: string;
	toast?: { message: string; actionLabel?: string; onActionPress?: () => void } | null;
};

interface AppStore {
	status: AppStateStatus;
	history: HistoryItem[];
	settings: Settings;
	ui: UIState;
	lastMedia?: { type: 'photo' | 'audio'; uri: string } | null;
	setStatus: (s: AppStateStatus) => void;
	setResult: (text: string) => void;
	clearResult: () => void;
	showToast: (t: NonNullable<UIState['toast']>) => void;
	hideToast: () => void;
	setLastMedia: (m: { type: 'photo' | 'audio'; uri: string } | null) => void;
	addHistory: (item: HistoryItem) => Promise<void>;
	removeHistory: (id: string) => Promise<void>;
	loadHistory: () => Promise<void>;
	saveSettings: (s: Partial<Settings>) => Promise<void>;
	loadSettings: () => Promise<void>;
	getAIClient: () => Promise<ReturnType<typeof createAIClient>>;
}

const HISTORY_KEY = 'APP_HISTORY_V1';
const SECURE_KEY = 'APP_SECURE_SETTINGS_V1';

export const useAppStore = create<AppStore>((set, get) => ({
	status: 'IDLE',
	history: [],
	settings: { provider: 'mock', apiBaseUrl: '', apiKey: '' },
	ui: { resultSheetOpen: false, resultText: '' },
	lastMedia: null,
	setStatus: (s) => set({ status: s }),
	setResult: (text) => set({ ui: { ...get().ui, resultSheetOpen: true, resultText: text }, status: 'SHOW_RESULT' }),
	clearResult: () => set({ ui: { ...get().ui, resultSheetOpen: false, resultText: '' }, status: 'IDLE' }),
	showToast: (toast) => set({ ui: { ...get().ui, toast } }),
	hideToast: () => set({ ui: { ...get().ui, toast: null } }),
	setLastMedia: (m) => set({ lastMedia: m }),
	addHistory: async (item) => {
		const updated = [item, ...get().history];
		set({ history: updated });
		await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
	},
	removeHistory: async (id) => {
		const updated = get().history.filter((h) => h.id !== id);
		set({ history: updated });
		await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
	},
	loadHistory: async () => {
		const data = await AsyncStorage.getItem(HISTORY_KEY);
		if (data) set({ history: JSON.parse(data) });
	},
	saveSettings: async (partial) => {
		const next = { ...get().settings, ...partial };
		set({ settings: next });
		await SecureStore.setItemAsync(SECURE_KEY, JSON.stringify(next));
	},
	loadSettings: async () => {
		const raw = await SecureStore.getItemAsync(SECURE_KEY);
		if (raw) {
			set({ settings: JSON.parse(raw) });
			return;
		}
		// fallback to env via app config
		const extra = (Constants as any).expoConfig?.extra ?? (Constants as any).manifest2?.extra ?? {};
		const provider = extra.AI_PROVIDER ?? 'mock';
		const apiBaseUrl = extra.API_BASE_URL ?? '';
		const apiKey = extra.API_KEY ?? '';
		set({ settings: { provider, apiBaseUrl, apiKey } });
	},
	getAIClient: async () => {
		const { settings } = get();
		return createAIClient({ provider: settings.provider, apiBaseUrl: settings.apiBaseUrl, apiKey: settings.apiKey });
	},
}));