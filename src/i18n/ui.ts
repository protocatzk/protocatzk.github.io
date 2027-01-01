export const languages = {
	de: 'Deutsch',
	en: 'English',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'de';

export const ui = {
	de: {
		'meta.title': 'Proto — Software für Livestreams & Automatisierung',
		'meta.description':
			'Portfolio von Proto: RELAY für Livestream-Regie, Orion für TikTok-LIVE-Tracking und TokTracker als Vorgänger von Orion.',

		'nav.label': 'Hauptnavigation',
		'nav.projects': 'Projekte',
		'nav.about': 'Über',
		'lang.label': 'Sprache wechseln',
		'skip': 'Zum Inhalt springen',

		'profile.role': 'Software & Infrastruktur',

		'hero.title': 'Tools für Livestreams und ihre Daten.',
		'hero.lead':
			'Entwickler aus Deutschland. Mit RELAY steuere ich Livestreams für YouTube, mit Orion erfasse und analysiere ich TikTok-LIVE-Daten.',
		'hero.cta.projects': 'Projekte',
		'hero.cta.github': 'GitHub',

		'projects.title': 'Projekte',
		'projects.more': 'Weitere Projekte',
		'projects.predecessorBadge': 'Vorgänger',
		'projects.all': 'Alle auf GitHub',
		'projects.empty': 'Keine öffentlichen Projekte gefunden.',

		'about.title': 'Über',
		'about.text':
			'Ich baue am liebsten Systeme, die zuverlässig im Hintergrund laufen — Daten sammeln, verarbeiten und verfügbar machen. Wenn ein Tool fehlt, baue ich es selbst. Meist mit TypeScript, Vue und Python auf Docker und Linux.',
		'about.stack': 'Stack',

		'footer.links': 'Footer-Links',
		'footer.top': 'Nach oben',
	},
	en: {
		'meta.title': 'Proto — Software for livestreams & automation',
		'meta.description':
			'Portfolio of Proto: RELAY for live production, Orion for TikTok LIVE tracking, and its predecessor TokTracker.',

		'nav.label': 'Main navigation',
		'nav.projects': 'Projects',
		'nav.about': 'About',
		'lang.label': 'Switch language',
		'skip': 'Skip to content',

		'profile.role': 'Software & infrastructure',

		'hero.title': 'Tools for livestreams and their data.',
		'hero.lead':
			'Developer based in Germany. I run YouTube live productions with RELAY, and capture and analyze TikTok LIVE data with Orion.',
		'hero.cta.projects': 'Projects',
		'hero.cta.github': 'GitHub',

		'projects.title': 'Projects',
		'projects.more': 'More projects',
		'projects.predecessorBadge': 'Predecessor',
		'projects.all': 'All on GitHub',
		'projects.empty': 'No public projects found.',

		'about.title': 'About',
		'about.text':
			'I like building systems that run quietly in the background — collecting, processing, and exposing data. When a tool is missing, I build it myself. Mostly TypeScript, Vue, and Python on Docker and Linux.',
		'about.stack': 'Stack',

		'footer.links': 'Footer links',
		'footer.top': 'Top',
	},
} as const;

export type UiKey = keyof (typeof ui)[typeof defaultLang];
