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

		'brand.subtitle': 'TYPESCRIPT · PYTHON',
		'nav.label': 'Hauptnavigation',
		'nav.projects': 'Projekte',
		'nav.about': 'Über',
		'nav.contact': 'Kontakt',
		'lang.label': 'Sprache wechseln',
		'skip': 'Zum Inhalt springen',

		'hero.eyebrow': 'PORTFOLIO',
		'hero.title': 'Tools für Livestreams und ihre Daten.',
		'hero.lead':
			'Ich bin Proto, Entwickler aus Deutschland. Mit RELAY steuere ich Livestreams für YouTube. Orion erfasst TikTok-LIVE-Ereignisse und macht sie auswertbar.',
		'hero.cta.projects': 'Projekte ansehen',
		'hero.cta.github': 'GitHub',
		'hero.pill.location': 'Deutschland',
		'hero.pill.hosting': 'Self-hosted',
		'hero.pill.stack': 'TypeScript · Vue 3',

		'profile.label': 'Profil',
		'profile.role': 'Software & Infrastruktur',
		'profile.handle': 'HANDLE',
		'profile.base': 'BASIS',
		'profile.focus': 'FOKUS',
		'profile.focus.value': 'Livestream-Tools',
		'profile.status': 'STATUS',
		'profile.status.value': 'Public Repos',

		'projects.eyebrow': 'PROJEKTE',
		'projects.title': 'Was ich baue',
		'projects.hint':
			'Livestream-Regie mit RELAY, Event-Tracking mit Orion.',
		'projects.predecessor': 'Projektgeschichte',
		'projects.other': 'Weitere Projekte',
		'projects.updated': 'Aktualisiert',
		'projects.stars': 'Sterne',
		'projects.open': 'Repo ansehen',
		'projects.empty': 'Keine öffentlichen Projekte gefunden.',
		'projects.all': 'Alle Repositories',
		'projects.noDescription': 'Keine Beschreibung im Repository hinterlegt.',

		'about.eyebrow': 'ÜBER',
		'about.title': 'Wie ich arbeite.',
		'about.p1':
			'Ich baue am liebsten Systeme, die im Hintergrund laufen: Daten sammeln, verarbeiten und verfügbar machen. Wenn mir ein Tool fehlt, baue ich es selbst — und meistens bleibt es dann im Einsatz.',
		'about.p2':
			'RELAY und Orion setzen auf TypeScript und Vue. Python steckt in TokTracker und meinen Automatisierungen. Docker und Linux bilden die Basis für den Betrieb.',
		'about.stack': 'STACK',

		'contact.eyebrow': 'KONTAKT',
		'contact.title': 'Fragen oder Ideen?',
		'contact.text':
			'Wenn du Fragen zu einem Projekt hast oder etwas Ähnliches brauchst, schreib mir auf GitHub. Dort liegen auch alle Repositories.',
		'contact.cta': 'Auf GitHub schreiben',

		'footer.links': 'Footer-Links',
		'footer.top': 'Nach oben',
	},
	en: {
		'meta.title': 'Proto — Software for livestreams & automation',
		'meta.description':
			'Portfolio of Proto: RELAY for live production, Orion for TikTok LIVE tracking, and its predecessor TokTracker.',

		'brand.subtitle': 'TYPESCRIPT · PYTHON',
		'nav.label': 'Main navigation',
		'nav.projects': 'Projects',
		'nav.about': 'About',
		'nav.contact': 'Contact',
		'lang.label': 'Switch language',
		'skip': 'Skip to content',

		'hero.eyebrow': 'PORTFOLIO',
		'hero.title': 'Tools for livestreams and their data.',
		'hero.lead':
			"I'm Proto, a developer based in Germany. I use RELAY to run live productions on YouTube. Orion records TikTok LIVE events and makes them available for analysis.",
		'hero.cta.projects': 'See projects',
		'hero.cta.github': 'GitHub',
		'hero.pill.location': 'Germany',
		'hero.pill.hosting': 'Self-hosted',
		'hero.pill.stack': 'TypeScript · Vue 3',

		'profile.label': 'Profile',
		'profile.role': 'Software & infrastructure',
		'profile.handle': 'HANDLE',
		'profile.base': 'BASE',
		'profile.focus': 'FOCUS',
		'profile.focus.value': 'Livestream tools',
		'profile.status': 'STATUS',
		'profile.status.value': 'Public repos',

		'projects.eyebrow': 'PROJECTS',
		'projects.title': 'What I build',
		'projects.hint':
			'Live production with RELAY, event tracking with Orion.',
		'projects.predecessor': 'Project history',
		'projects.other': 'More projects',
		'projects.updated': 'Updated',
		'projects.stars': 'Stars',
		'projects.open': 'View repo',
		'projects.empty': 'No public projects found.',
		'projects.all': 'All repositories',
		'projects.noDescription': 'No description provided in the repository.',

		'about.eyebrow': 'ABOUT',
		'about.title': 'How I work.',
		'about.p1':
			'I like building systems that run in the background: collecting, processing and exposing data. When a tool is missing, I build it myself — and most of the time it stays in use.',
		'about.p2':
			'RELAY and Orion use TypeScript and Vue. Python powers TokTracker and my automation tools. I deploy on Docker and Linux.',
		'about.stack': 'STACK',

		'contact.eyebrow': 'CONTACT',
		'contact.title': 'Questions or ideas?',
		'contact.text':
			'If you have questions about a project or need something similar, message me on GitHub. All repositories are there too.',
		'contact.cta': 'Message me on GitHub',

		'footer.links': 'Footer links',
		'footer.top': 'Back to top',
	},
} as const;

export type UiKey = keyof (typeof ui)[typeof defaultLang];
