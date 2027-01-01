import type { Lang } from '../i18n/ui';

type ProjectOverride = {
	title: string;
	order: number;
	featured?: boolean;
	predecessor?: boolean;
	logo?: string;
	url?: string;
	description: Record<Lang, string>;
	tags: string[];
};

/** Localized copy for selected projects. The GitHub feed supplies repository metadata. */
export const projectOverrides: Record<string, ProjectOverride> = {
	'relay-ts': {
		title: 'RELAY',
		order: 1,
		featured: true,
		logo: 'projects/relay.webp',
		url: 'https://github.com/positroniumlabs/relay-ts',
		description: {
			de: 'Regie für TikTok LIVE auf YouTube — schaltet nahtlos zwischen Livestreams, Videos und Pausenbildern, während Ausgabe und Overlays weiterlaufen.',
			en: 'Production control for TikTok LIVE on YouTube — switches cleanly between live streams, videos, and pause screens while output and overlays stay online.',
		},
		tags: ['TypeScript', 'Vue 3', 'FFmpeg', 'Docker'],
	},
	orion: {
		title: 'Orion',
		order: 2,
		featured: true,
		logo: 'projects/orion.svg',
		url: 'https://github.com/protocatzk/orion',
		description: {
			de: 'Überwacht TikTok-LIVE-Watchlists, archiviert Raumereignisse und erkennt Lücken. Vue-Konsole und REST-API für Live-Sessions und TokTracker-Daten.',
			en: 'Monitors TikTok LIVE watchlists, archives room events, and tracks coverage gaps. Vue console and REST API for live sessions and TokTracker history.',
		},
		tags: ['TypeScript', 'Vue 3', 'PostgreSQL', 'Docker'],
	},
	toktracker: {
		title: 'TokTracker',
		order: 3,
		predecessor: true,
		url: 'https://github.com/positroniumlabs/toktracker',
		description: {
			de: 'Vorgänger von Orion für TikTok-LIVE-Tracking mit Dashboard und Telegram-Reports. Exporte lassen sich in Orion importieren.',
			en: 'Orion’s predecessor for TikTok LIVE tracking with dashboard and Telegram reports. Exports can be imported into Orion.',
		},
		tags: ['Python', 'FastAPI', 'Docker', 'MariaDB', 'Redis'],
	},
	restreamer: {
		title: 'Restreamer',
		order: 4,
		description: {
			de: 'Nimmt einen TikTok-Stream an und verteilt ihn an mehrere Ziele. Läuft als Docker-Service mit Reconnect-Logik.',
			en: 'Takes one TikTok stream and forwards it to multiple destinations. Runs as a Docker service with reconnect handling.',
		},
		tags: ['Python', 'Docker', 'FFmpeg'],
	},
	'streamrecorder-n8n-vod-uploader': {
		title: 'Streamrecorder · n8n VOD Uploader',
		order: 5,
		description: {
			de: 'Nimmt Streams auf und übergibt die VODs per n8n-Workflow an den nächsten Schritt — ohne manuelles Hochladen.',
			en: 'Records streams and hands the VODs to the next step via an n8n workflow — no manual uploading.',
		},
		tags: ['Python', 'n8n', 'Automation'],
	},
	'fractal.py': {
		title: 'fractal.py',
		order: 6,
		description: {
			de: 'Kleine Python-Spielwiese für Fraktale und prozedurale Grafik.',
			en: 'A small Python playground for fractals and procedural graphics.',
		},
		tags: ['Python', 'Generative Art'],
	},
	tidal: {
		title: 'tidal',
		order: 7,
		description: {
			de: 'TidalCycles-Sketches: generative Patterns und Live-Coding.',
			en: 'TidalCycles sketches: generative patterns and live coding.',
		},
		tags: ['TidalCycles', 'Live Coding'],
	},
	'ssh-toolchain': {
		title: 'ssh-toolchain',
		order: 8,
		description: {
			de: 'Meine SSH-Helfer: Keys, Hosts und Deploy-Skripte an einem Ort.',
			en: 'My SSH helpers: keys, hosts and deploy scripts in one place.',
		},
		tags: ['Shell', 'SSH', 'DevOps'],
	},
};

/** Profile/config repositories that should not appear as portfolio projects. */
export const excludedRepos = new Set([
	'protocatzk',
	'protocatzk.github.com',
	'protocatzk.github.io',
]);
