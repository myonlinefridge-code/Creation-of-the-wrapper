import { describe, it, expect, beforeEach } from 'vitest';
import { useAppStore } from '../store/useAppStore';

describe('useAppStore', () => {
	beforeEach(() => {
		useAppStore.setState({ history: [], status: 'IDLE', ui: { resultSheetOpen: false, resultText: '' } });
	});

	it('adds and removes history items', async () => {
		await useAppStore.getState().addHistory({ id: '1', type: 'photo', uri: 'file://a.jpg', timestamp: 1, resultText: 'X' });
		expect(useAppStore.getState().history.length).toBe(1);
		await useAppStore.getState().removeHistory('1');
		expect(useAppStore.getState().history.length).toBe(0);
	});
});