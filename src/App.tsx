import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Boxes, Github, MapPin, Moon, ShoppingBag, Sun } from 'lucide-react';
import { content, githubUrl, projects, type Language } from './content';

type Theme = 'light' | 'dark';

function initialLanguage(): Language {
  try {
    return localStorage.getItem('kz-language') === 'pl' ? 'pl' : 'en';
  } catch {
    return 'en';
  }
}

function initialTheme(): Theme {
  try {
    const saved = localStorage.getItem('kz-theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Use the system preference when storage is unavailable.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

const icons = { civic: MapPin, warehouse: Boxes, shop: ShoppingBag };

export default function App() {
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const t = content[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#18181b' : '#fafafa');
    try {
      localStorage.setItem('kz-language', language);
      localStorage.setItem('kz-theme', theme);
    } catch {
      // The page still works without persistent storage.
    }
  }, [language, theme]);

  return (
    <>
      <a className="skip-link" href="#main">{t.skip}</a>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Krzysztof Zelman">KZ<span>.</span></a>
        <nav aria-label={language === 'pl' ? 'Nawigacja główna' : 'Main navigation'}>
          <a href="#projects">{t.projects}</a>
          <a href="#about">{t.about}</a>
          <a href="#contact">{t.contact}</a>
        </nav>
        <div className="tools">
          <button type="button" className="icon-button language" aria-label={t.language} onClick={() => setLanguage(language === 'en' ? 'pl' : 'en')}>{language.toUpperCase()}</button>
          <button type="button" className="icon-button" aria-label={t.theme} aria-pressed={theme === 'dark'} onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </header>

      <main id="main">
        <section className="intro" id="home">
          <p className="greeting">{t.greeting}</p>
          <h1>{t.headline}<em>{t.tagline}</em></h1>
          <p className="intro-copy">{t.intro}</p>
          <div className="actions">
            <a className="primary" href="#projects">{t.explore}<ArrowDownRight size={17} /></a>
            <a className="secondary" href={githubUrl} target="_blank" rel="noopener noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={15} /></a>
          </div>
        </section>

        <section className="work" id="projects">
          <div className="section-title"><h2>{t.selected}</h2><a href={githubUrl} target="_blank" rel="noopener noreferrer">{t.all}<ArrowUpRight size={15} /></a></div>
          <div className="projects">
            {projects.map(project => {
              const Icon = icons[project.cover];
              return (
                <article className={project.cover === 'civic' ? 'project feature' : 'project'} key={project.id}>
                  <a className={'cover ' + project.cover} href={githubUrl + '/' + project.repository} target="_blank" rel="noopener noreferrer" aria-label={project.title + ' — ' + t.source}>
                    {project.cover === 'civic' && <div className="city-grid" aria-hidden="true" />}
                    <div className="cover-inner">
                      <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
                      <strong>{project.title}<span>.</span></strong>
                      {'subtitle' in project && <small>{project.subtitle[language]}</small>}
                    </div>
                  </a>
                  <div className="details">
                    <div><h3>{project.title}</h3><p>{project.description[language]}</p></div>
                    <a href={githubUrl + '/' + project.repository} className="source-link" target="_blank" rel="noopener noreferrer" aria-label={project.title + ' — ' + t.source}><ArrowUpRight size={18} /></a>
                  </div>
                  <p className="tech">{project.technologies.join(' · ')}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="about" id="about">
          <div><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p></div>
          <div className="stack"><h3>{t.technologies}</h3><p>C# · .NET · SQL · Angular · React · Docker · Git</p></div>
        </section>

        <section className="contact" id="contact">
          <div><h2>{t.contactTitle}</h2><p>{t.contactText}</p></div>
          <a className="secondary" href={githubUrl} target="_blank" rel="noopener noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={15} /></a>
        </section>
      </main>
      <footer><span className="foot-brand">KZ<span>.</span></span><span>© {new Date().getFullYear()} Krzysztof Zelman</span><a href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a></footer>
    </>
  );
}
