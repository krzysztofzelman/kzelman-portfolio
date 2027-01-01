export type Language = 'en' | 'pl';

export const githubUrl = 'https://github.com/krzysztofzelman';

export const content = {
  en: {
    projects: 'Projects', about: 'About', contact: 'Contact',
    greeting: "Hi, I'm Krzysztof Zelman.",
    headline: 'Building software.', tagline: 'Learning by doing.',
    intro: 'From logistics to software development. I build practical web applications with C# and .NET.',
    explore: 'Explore my projects', selected: 'Selected work', all: 'All projects',
    aboutTitle: 'A little about me',
    aboutText: "My background is in logistics. Today, I'm developing my skills as a .NET developer and bringing that practical experience into software.",
    technologies: 'Technologies', contactTitle: "Let's connect",
    contactText: 'Find my work and development journey on GitHub.',
    theme: 'Toggle light and dark theme', language: 'Switch language to Polish',
    source: 'View source on GitHub', skip: 'Skip to content',
  },
  pl: {
    projects: 'Projekty', about: 'O mnie', contact: 'Kontakt',
    greeting: 'Cześć, jestem Krzysztof Zelman.',
    headline: 'Tworzę oprogramowanie.', tagline: 'Uczę się w praktyce.',
    intro: 'Od logistyki do programowania. Tworzę praktyczne aplikacje webowe w C# i .NET.',
    explore: 'Zobacz projekty', selected: 'Moje projekty', all: 'Wszystkie projekty',
    aboutTitle: 'Kilka słów o mnie',
    aboutText: 'Mam doświadczenie w logistyce. Dziś rozwijam się jako programista .NET i przekładam praktyczne doświadczenie na tworzenie oprogramowania.',
    technologies: 'Technologie', contactTitle: 'Pozostańmy w kontakcie',
    contactText: 'Moje projekty i postępy w nauce znajdziesz na GitHubie.',
    theme: 'Przełącz jasny i ciemny motyw', language: 'Zmień język na angielski',
    source: 'Zobacz kod na GitHubie', skip: 'Przejdź do treści',
  },
} as const;

export const projects = [
  {
    id: 'smart-myslowice', title: 'Smart Mysłowice', cover: 'civic',
    repository: 'smart-myslowice-v2',
    description: { en: 'Local information and public services in one place.', pl: 'Lokalne informacje i usługi publiczne w jednym miejscu.' },
    subtitle: { en: 'City information platform', pl: 'Miejski serwis informacyjny' },
    technologies: ['ASP.NET Core', 'React', 'REST API'],
  },
  {
    id: 'warehouse', title: 'Warehouse', cover: 'warehouse',
    repository: 'Warehouse',
    description: { en: 'Inventory management inspired by real logistics.', pl: 'Zarządzanie magazynem inspirowane logistyką.' },
    technologies: ['C#', 'Angular', 'SQL'],
  },
  {
    id: 'shop', title: 'Shop', cover: 'shop',
    repository: 'Shop',
    description: { en: 'Product catalog and order management.', pl: 'Katalog produktów i zarządzanie zamówieniami.' },
    technologies: ['.NET', 'Angular', 'SQLite'],
  },
] as const;
