export type AIProvider = 'mock' | 'openai' | 'custom';

export interface AIClientConfig {
	provider: AIProvider;
	apiBaseUrl?: string;
	apiKey?: string;
}

export interface AIResult {
	text: string;
	meta?: Record<string, any>;
}

export interface AIClient {
	analyzeImage: (uri: string) => Promise<AIResult>;
	transcribeAudio: (uri: string) => Promise<AIResult>;
	ask: (text: string) => Promise<AIResult>;
}

export function createAIClient(config: AIClientConfig): AIClient {
	if (config.provider === 'mock') {
		return {
			analyzeImage: async (uri: string) => {
				await wait(400);
				return { text: 'Mock image analysis: detected document edges and text snippets.' };
			},
			transcribeAudio: async (uri: string) => {
				await wait(500);
				return { text: 'Mock transcription: Hello world, this is a test recording.' };
			},
			ask: async (text: string) => {
				await wait(300);
				return { text: `Mock answer to: ${text}` };
			},
		};
	}

	// TODO: Implement real providers below.
	// openai example (Vision and Transcription) or custom REST endpoint
	return {
		analyzeImage: async (uri: string) => {
			// Replace with actual upload/request to config.apiBaseUrl using fetch
			throw new Error('AI provider not implemented');
		},
		transcribeAudio: async (uri: string) => {
			throw new Error('AI provider not implemented');
		},
		ask: async (text: string) => {
			throw new Error('AI provider not implemented');
		},
	};
}

function wait(ms: number) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}