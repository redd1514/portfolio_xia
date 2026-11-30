import { useRef, useState } from 'react';
import { usePortfolioMotion } from './usePortfolioMotion';
import { useNavbarScroll } from './useNavbarScroll';
import { featured, studies, type Category, type Study } from './data/portfolio';
import { Render } from './components/Views';
import { ImageGallery } from './components/ImageGallery';
import { ContactFooter } from './components/ContactFooter';
import { BrandMark } from './components/BrandMark';
import { StudyDialog } from './components/StudyDialog';
import { ThemeToggle } from './components/ThemeToggle';
import { HoverSound } from './components/HoverSound';
import { FilterBar } from './components/FilterBar';
import { Dock } from './components/Dock';
import { useTheme } from './useTheme';
import { useMasthead } from './useMasthead';
import { ExperienceList, ProjectIndex, SkillSet } from './components/Resume';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource-variable/dm-sans';

const categories = ['All work', 'Residential', 'Interiors', 'Urban'] as const;

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const masthead = useRef<HTMLElement>(null);
  const [slide, setSlide] = useState(0);
  const [category, setCategory] = useState<Category | 'All work'>('All work');
  const [openStudy, setOpenStudy] = useState<Study | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const followNavLink = useNavbarScroll(() => setMenuOpen(false));
  const visible = studies.filter(study => category === 'All work' || study.category === category);

  const { theme, toggle } = useTheme();

  usePortfolioMotion(root, category);
  useMasthead(masthead, menuOpen);

  return <div ref={root} id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="masthead" ref={masthead}><div className="shell header-row">
      <a href="#top" className="brand" aria-label="Xiannele Bermejo home" onClick={followNavLink}><BrandMark /><span>Xiannele Bermejo</span></a>
      <Dock open={menuOpen} follow={followNavLink}
        onEscape={() => { setMenuOpen(false); root.current?.querySelector<HTMLButtonElement>('.menu-toggle')?.focus(); }} />
      <div className="header-actions">
        <HoverSound />
        <ThemeToggle theme={theme} toggle={toggle} />
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-nav"
          onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span></button>
      </div>
    </div><span className="scroll-progress" aria-hidden="true" /></header>

    <main id="main">
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow hero-label"><span />Architecture portfolio</p>
          <h1 id="hero-title" aria-label="Xiannele Bermejo"><span className="name-line">Xiannele</span><em className="name-line">Bermejo<span>.</span></em></h1>
          <p className="intro">Architecture student in Quezon City, exploring how people live in and move through built spaces.</p>
          <a className="primary-button" href="#projects" onClick={followNavLink}>
            <span>View selected work</span><span className="button-arrow" aria-hidden="true"><span>↓</span></span></a>
        </div>
        <ImageGallery views={featured} variant="hero" index={slide} change={setSlide} />
      </section>

      <section id="about" className="about shell"><figure className="about-image" data-parallax><div className="image-layer">
        <Render view={studies[2].views[2]} sizes="(max-width: 759px) 100vw, 45vw" /></div></figure>
        <div className="about-copy"><p className="eyebrow">About</p>
          <h2>Design at the<br/><em>human scale.</em></h2>
          <p>I'm Xiannele Mykaela A. Bermejo. I study architecture at the University of the East, Caloocan, and work as a draftsman in Valenzuela City. In the studio, I start with the site and the people who will use it.</p>
          <p>I'm drawn to Japanese architecture and sustainable design strategies. I study users at the scale of the community and of the individual, then plan spaces around how they will be used: how someone approaches a building, where daylight enters, and how a room accommodates everyday routines. Drawing and 3D modelling help me test those decisions.</p>
          <SkillSet />
        </div>
      </section>

      <section className="work-section" id="projects" aria-labelledby="work-title"><div className="shell">
        <div className="work-heading"><h2 id="work-title">Selected <em>work</em></h2>
          <FilterBar items={categories} value={category} change={setCategory} />
        </div>
        <p className="visually-hidden" role="status">{visible.length} studies shown</p>
        <div className="study-grid">{visible.map(study => <button className="study-card" key={study.title} onClick={() => setOpenStudy(study)} aria-label={'View ' + study.title}>
          <span className="card-image"><span className="image-layer"><Render view={study.views[0]} sizes="(max-width: 620px) 100vw, (max-width: 999px) 50vw, 33vw" /></span></span>
          <span className="card-caption"><span><span className="eyebrow">{study.category}</span><span className="card-title">{study.title}</span></span>
            <span className="open-icon" aria-hidden="true">+</span></span>
        </button>)}</div>
        <ProjectIndex openStudy={setOpenStudy} />
      </div></section>

      <section id="experience" className="experience shell"><div className="section-rule" />
        <div className="experience-layout"><h2>Experience <em>&amp;</em><br/>education</h2>
          <ExperienceList /></div>
      </section>
    </main>
    <ContactFooter openStudy={setOpenStudy} followLink={followNavLink} />
    {openStudy && <StudyDialog study={openStudy} dismiss={() => setOpenStudy(null)} />}
  </div>;
}
