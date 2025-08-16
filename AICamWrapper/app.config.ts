import 'dotenv/config';

export default ({ config }: any) => ({
	...config,
	extra: {
		AI_PROVIDER: process.env.AI_PROVIDER ?? 'mock',
		API_BASE_URL: process.env.API_BASE_URL ?? '',
		API_KEY: process.env.API_KEY ?? '',
	},
});