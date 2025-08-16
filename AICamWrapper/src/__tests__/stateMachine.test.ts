import { describe, it, expect, beforeEach } from 'vitest';
import { useAppStore } from '../store/useAppStore';

describe('state machine', () => {
	beforeEach(() => {
		useAppStore.setState({ status: 'IDLE', ui: { resultSheetOpen: false, resultText: '' } });
	});

	it('IDLE -> CAPTURING -> PROCESSING -> SHOW_RESULT -> IDLE', () => {
		useAppStore.getState().setStatus('CAPTURING');
		expect(useAppStore.getState().status).toBe('CAPTURING');
		useAppStore.getState().setStatus('PROCESSING');
		expect(useAppStore.getState().status).toBe('PROCESSING');
		useAppStore.getState().setResult('hello');
		expect(useAppStore.getState().status).toBe('SHOW_RESULT');
		expect(useAppStore.getState().ui.resultSheetOpen).toBe(true);
		useAppStore.getState().clearResult();
		expect(useAppStore.getState().status).toBe('IDLE');
		expect(useAppStore.getState().ui.resultSheetOpen).toBe(false);
	});

	it('IDLE -> RECORDING -> PROCESSING -> SHOW_RESULT', () => {
		useAppStore.getState().setStatus('RECORDING');
		expect(useAppStore.getState().status).toBe('RECORDING');
		useAppStore.getState().setStatus('PROCESSING');
		expect(useAppStore.getState().status).toBe('PROCESSING');
		useAppStore.getState().setResult('ok');
		expect(useAppStore.getState().status).toBe('SHOW_RESULT');
	});
});