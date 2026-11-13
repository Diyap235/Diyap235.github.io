import { useState, useEffect } from 'react';
import './styles/global.css';
import './styles/components.css';

// ── All data ────────────────────────────────────────────────
const DATA = {
  name: "Diya Prajapati",
  tagline: "Building technology. Leading communities. Creating impact.",
  description: "Computer Science undergraduate, software developer and AWS Student Builder Group Leader. Curious about technology, people and building meaningful things.",
  location: "Vadodara, Gujarat, India",
  photo: "/diya-profile.jpg",
  resume: "/documents/resume.pdf",
  resumeFilename: "Diya_Prajapati_Resume.pdf",
  email: "diyap2359@gmail.com",
  github: "https://github.com/Diyap235",
  linkedin: "https://www.linkedin.com/in/diya-h-prajapati/",
};

const BOOKS = [
  { id:"about",        number:"01", title:"About Me",     color:"#89947A" },
  { id:"projects",     number:"02", title:"Projects",     color:"#B8755B" },
  { id:"experience",   number:"03", title:"Experience",   color:"#806044" },
  { id:"leadership",   number:"04", title:"Leadership",   color:"#6B7F72" },
  { id:"achievements", number:"05", title:"Achievements", color:"#9C7E5E" },
  { id:"publications", number:"06", title:"Publications", color:"#7D6B8A" },
  { id:"skills",       number:"07", title:"Skills",       color:"#5B7A8A" },
  { id:"contact",      number:"08", title:"Contact",      color:"#C4A882", dark:true },
];

// ── Minimal inline SVG icons ────────────────────────────────
const IconMenu = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>;
const IconX    = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const IconDown = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>;
const IconPin  = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>;
const IconDl   = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
const IconGh   = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>;
const IconLi   = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>;
const IconMail = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>;
const IconLink = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>;
const IconBook = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

// ── Section content ─────────────────────────────────────────
function AboutSection() {
  return (
    <div className="modal-content">
      <p className="modal-lead">I'm a Computer Science undergraduate at CHARUSAT, building at the intersection of AI, full-stack engineering, and community leadership.</p>
      <p className="modal-para">My journey in tech started with curiosity and a stubborn belief that software can solve real problems. Today, I build AI-powered products, lead student communities, and compete in hackathons.</p>
      <p className="modal-para">Beyond code, I care deeply about people. As AWS Student Builder Group Leader, I bring students closer to emerging technologies through hands-on workshops, hackathons, and open conversations about careers in tech.</p>
      <div>
        <h3 className="modal-h3">Education</h3>
        <div className="edu-timeline">
          {[
            { inst: "Charotar University of Science and Technology (CHARUSAT)", deg: "B.Tech in Computer Science and Engineering", dur: "July 2024 – July 2028", grade: "CGPA: 8.0 / 10" },
            { inst: "Class XII", deg: "Higher Secondary", dur: "2024", grade: "89%" },
            { inst: "Class X",   deg: "Secondary School",  dur: "2022", grade: "97% · City Topper" },
          ].map((e, i, arr) => (
            <div key={i} className="edu-item">
              <div className="edu-item__marker">
                <div className="edu-item__dot" />
                {i < arr.length-1 && <div className="edu-item__line" />}
              </div>
              <div className="edu-item__body">
                <p className="edu-item__institution">{e.inst}</p>
                <p className="edu-item__degree">{e.deg}</p>
                <div className="edu-item__meta"><span>{e.dur}</span><span className="tag tag--sage">{e.grade}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectsSection() {
  const projects = [
    {
      id:"lumora", title:"Lumora", subtitle:"AI-Powered Internal Knowledge Assistant", year:"2026",
      desc:"An AI-powered internal knowledge assistant built for HR and IT knowledge retrieval, developed independently during a six-week internship at Space-O Technologies.",
      outcomes:["Integrated 7 company knowledge sources","Indexed 2,500 sentence-level vectors","Average response times below 2 seconds","85% correct cited responses across 20 real HR queries"],
      techs:["Python","FastAPI","React","ChromaDB","Groq API","RAG","LLaMA 3"],
      github:"https://github.com/Diyap235/lumora-rag-knowledge-assistant", live:null,
    },
    {
      id:"nova", title:"Nova AI", subtitle:"AI Writing Assistant Platform", year:"2025",
      desc:"A full-stack AI writing assistant platform with grammar checking, summarisation, keyword extraction, and content analysis.",
      outcomes:["Grammar checking and correction","Automatic summarisation","Keyword extraction","Content analysis","Deployed and publicly accessible"],
      techs:["Node.js","MongoDB","REST APIs","Vercel"],
      github:null, live:"https://nova-ai-writing-assistant-platform.vercel.app/",
    },
  ];
  return (
    <div className="modal-content">
      <p className="modal-lead">I build focused, meaningful software — from AI knowledge systems to full-stack writing tools.</p>
      {projects.map(p => (
        <article key={p.id} className="project-entry">
          <div className="project-entry__header">
            <div>
              <span className="text-label">{p.year}</span>
              <h3 className="project-entry__title">{p.title}</h3>
              <p className="project-entry__subtitle">{p.subtitle}</p>
            </div>
            <div className="project-entry__links">
              {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><IconGh /> Code</a>}
              {p.live   && <a href={p.live}   target="_blank" rel="noopener noreferrer" className="btn btn-outline"><IconLink /> Live</a>}
            </div>
          </div>
          <p className="modal-para">{p.desc}</p>
          <div className="project-detail">
            <div className="project-detail__block">
              <p className="project-detail__label text-label">Key Outcomes</p>
              <ul className="modal-list">{p.outcomes.map((o,i)=><li key={i}>{o}</li>)}</ul>
            </div>
          </div>
          <div className="tech-tags">{p.techs.map(t=><span key={t} className="tag">{t}</span>)}</div>
        </article>
      ))}
    </div>
  );
}

function ExperienceSection() {
  const exp = [
    { role:"Student Builder Group Leader (Club Captain)", org:"AWS Student Builder Group — CHARUSAT", dur:"September 2026 – Present", type:"Leadership", dotClass:"exp-item__dot--sage",
      resp:["Lead the student technology community and direct team operations","Shape community initiatives connecting students with emerging technologies","Lead planning and execution of workshops, hackathons, bootcamps and career guidance sessions"],
      note:"Previously served as Community Engagement Team Member (July 2025 – July 2026), contributing to events that collectively engaged 700+ participants." },
    { role:"Software Engineer Intern — AI & Full Stack", org:"Space-O Technologies", dur:"May 2026 – June 2026", type:"Industry", dotClass:"exp-item__dot--terra",
      resp:["Independently developed Lumora — an AI-powered knowledge assistant","Built document ingestion, semantic search and conversational workflows","Enabled employees to retrieve relevant information from internal knowledge sources"],
      note:null },
    { role:"Open Source Contributor", org:"GirlScript Summer of Code (GSSOC)", dur:"July 2025 – October 2025", type:"Open Source", dotClass:"exp-item__dot--wood",
      resp:["Delivered 32+ merged pull requests to an open-source Job Portal","Improved interface consistency, responsiveness and user experience","Collaborated through GitHub issues, pull requests and code reviews"],
      note:null },
  ];
  return (
    <div className="modal-content">
      <p className="modal-lead">My professional path spans industry internships, open source, and student community leadership.</p>
      <div className="exp-timeline">
        {exp.map((e,i)=>(
          <div key={i} className="exp-item">
            <div className="exp-item__marker">
              <div className={'exp-item__dot '+e.dotClass} />
              {i < exp.length-1 && <div className="exp-item__line" />}
            </div>
            <div className="exp-item__body">
              <div className="exp-item__header"><span className="tag">{e.type}</span><span className="text-label">{e.dur}</span></div>
              <h3 className="exp-item__role">{e.role}</h3>
              <p className="exp-item__org">{e.org}</p>
              <ul className="modal-list">{e.resp.map((r,ri)=><li key={ri}>{r}</li>)}</ul>
              {e.note && <p className="exp-item__note">{e.note}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LeadershipSection() {
  return (
    <div className="modal-content">
      <p className="modal-lead">Building the next generation of technology leaders.</p>
      <p className="modal-para">As AWS Student Builder Group Leader at CHARUSAT, I bring together curious minds and connect them with the tools, mentors, and opportunities they need to grow.</p>
      <div className="leadership-highlights">
        {[
          { label:"700+", desc:"Participants engaged through university-level and state-level technical events (as Community Engagement Team Member)" },
          { label:"Workshops", desc:"Hands-on technical workshops on emerging technologies" },
          { label:"Hackathons", desc:"Organised and participated in hackathons connecting students with industry" },
          { label:"Bootcamps", desc:"Technology bootcamps and career guidance sessions" },
        ].map((h,i)=>(
          <div key={i} className="highlight-card">
            <p className="highlight-card__value font-serif">{h.label}</p>
            <p className="highlight-card__desc">{h.desc}</p>
          </div>
        ))}
      </div>
      <div className="leadership-note">
        <IconBook />
        <p>This section grows with every event and workshop we run. Currently shaping the future of tech communities at CHARUSAT.</p>
      </div>
    </div>
  );
}

function AchievementsSection() {
  const list = [
    { title:"GirlScript Summer of Code 2025", highlight:"Top 2% · AIR 56", detail:"All India Rank 56 among 98,500+ participants", cat:"Open Source" },
    { title:"Odoo × Gandhinagar 2026",         highlight:"Grand Finale",    detail:"Led team among 20,000+ teams", cat:"Hackathon" },
    { title:"Open Source Hackathon",            highlight:"Rank 6",          detail:"Organised by Google Developer Groups", cat:"Hackathon" },
    { title:"Flipkart GRID 7.0",                highlight:"Round 2",         detail:"Shortlisted among 1,80,000+ participants", cat:"Competition" },
    { title:"NEXOTHON 2025",                    highlight:"Rank 28",         detail:"National-level hackathon", cat:"Hackathon" },
    { title:"Academic Excellence",              highlight:"City Topper",     detail:"Class X · 97%", cat:"Academic" },
    { title:"Public Speaking & Essay",          highlight:"Winner",          detail:"District-level competitions", cat:"Academic" },
  ];
  return (
    <div className="modal-content">
      <p className="modal-lead">A collection of milestones earned through curiosity, persistence and competitive spirit.</p>
      <div className="achievements-grid">
        {list.map((a,i)=>(
          <div key={i} className="ach-card">
            <span className="text-label">{a.cat}</span>
            <p className="ach-card__highlight font-serif">{a.highlight}</p>
            <p className="ach-card__title">{a.title}</p>
            <p className="ach-card__detail">{a.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PublicationsSection() {
  return (
    <div className="modal-content">
      <p className="modal-lead">Writing helps me think through ideas and share what I have learned with others.</p>
      <article className="pub-entry">
        <span className="text-label">2026 · AWS Builder Center</span>
        <h3 className="pub-entry__title">
          <a href="https://builder.aws.com/content/3KmCMNqKra9TOT260W8RVeBjLEJ/from-participant-to-leader-the-dream-i-carried-into-college" target="_blank" rel="noopener noreferrer" className="pub-entry__link">
            From Participant to Leader: The Dream I Carried Into College <IconLink />
          </a>
        </h3>
        <p className="modal-para">A personal reflection on the journey from being a curious participant in technology communities to becoming a student leader — and what that transition teaches about ambition, responsibility and growth.</p>
        <a href="https://builder.aws.com/content/3KmCMNqKra9TOT260W8RVeBjLEJ/from-participant-to-leader-the-dream-i-carried-into-college" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
          <IconLink /> Read on AWS Builder Center
        </a>
      </article>
    </div>
  );
}

function SkillsSection() {
  const skills = {
    "Programming":            ["C","C++","Python","JavaScript","SQL"],
    "AI & Data":              ["RAG","NLP","ChromaDB","Sentence Transformers","LLM APIs","Machine Learning"],
    "Development":            ["React","Node.js","FastAPI","MongoDB","REST APIs"],
    "Computer Science":       ["Data Structures & Algorithms","OOP","DBMS","Operating Systems"],
    "Tools & Collaboration":  ["Excel","Jira","Tableau"],
  };
  return (
    <div className="modal-content">
      <p className="modal-lead">Tools and technologies I work with confidently — from core programming to AI pipelines.</p>
      <div className="skills-groups">
        {Object.entries(skills).map(([cat, items]) => (
          <div key={cat} className="skill-group">
            <h3 className="skill-group__title text-label">{cat}</h3>
            <div className="skill-group__tags">{items.map(s=><span key={s} className="tag">{s}</span>)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactSection() {
  return (
    <div className="modal-content">
      <p className="modal-lead">Every great story starts somewhere.</p>
      <p className="modal-para">Have an interesting idea, opportunity or project in mind? I would love to hear from you.</p>
      <div className="contact-links">
        <a href={'mailto:'+DATA.email} className="contact-link">
          <div className="contact-link__icon"><IconMail /></div>
          <div><p className="text-label">Email</p><p className="contact-link__value">{DATA.email}</p></div>
        </a>
        <a href={DATA.github} target="_blank" rel="noopener noreferrer" className="contact-link">
          <div className="contact-link__icon"><IconGh /></div>
          <div><p className="text-label">GitHub</p><p className="contact-link__value">@Diyap235</p></div>
        </a>
        <a href={DATA.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">
          <div className="contact-link__icon"><IconLi /></div>
          <div><p className="text-label">LinkedIn</p><p className="contact-link__value">diya-h-prajapati</p></div>
        </a>
        <div className="contact-link contact-link--static">
          <div className="contact-link__icon"><IconPin /></div>
          <div><p className="text-label">Location</p><p className="contact-link__value">{DATA.location}</p></div>
        </div>
      </div>
      <div className="contact-resume">
        <p className="modal-para">Prefer to review my work on paper?</p>
        <a href={DATA.resume} download={DATA.resumeFilename} className="btn btn-primary">
          <IconDl /> Download Resume
        </a>
      </div>
    </div>
  );
}

function getSection(id) {
  if (id==='about')        return <AboutSection />;
  if (id==='projects')     return <ProjectsSection />;
  if (id==='experience')   return <ExperienceSection />;
  if (id==='leadership')   return <LeadershipSection />;
  if (id==='achievements') return <AchievementsSection />;
  if (id==='publications') return <PublicationsSection />;
  if (id==='skills')       return <SkillsSection />;
  if (id==='contact')      return <ContactSection />;
  return null;
}

// ── Book Modal ──────────────────────────────────────────────
function BookModal({ book, onClose }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const id = requestAnimationFrame(() => setVisible(true));
    const esc = (e) => { if (e.key==='Escape') close(); };
    window.addEventListener('keydown', esc);
    return () => { document.body.style.overflow = ''; cancelAnimationFrame(id); window.removeEventListener('keydown', esc); };
  }, []);
  const close = () => { setVisible(false); setTimeout(onClose, 320); };
  return (
    <div className="modal-root">
      <div className={'modal-backdrop'+(visible?' modal-backdrop--visible':'')} onClick={close} />
      <div className={'modal-panel'+(visible?' modal-panel--visible':'')}>
        <div className="modal-panel__header">
          <div className="modal-panel__header-inner">
            <div>
              <span className="text-label modal-panel__num">{book.number}</span>
              <h2 className="modal-panel__title font-serif">{book.title}</h2>
            </div>
            <button className="modal-close" onClick={close} aria-label="Close">
              <IconX />
            </button>
          </div>
          <div className="modal-panel__accent" style={{background:book.color}} />
        </div>
        <div className="modal-panel__body">{getSection(book.id)}</div>
      </div>
    </div>
  );
}

// ── Bookshelf ───────────────────────────────────────────────
function Bookshelf({ onOpen }) {
  const icons = { about:'◈', projects:'◉', experience:'◎', leadership:'◆', achievements:'★', publications:'◐', skills:'◧', contact:'◇' };
  return (
    <section id="library" className="bookshelf-section">
      <div className="container">
        <div className="bookshelf-header">
          <p className="text-label">Digital Library</p>
          <h2 className="section-title bookshelf-header__title">My professional library</h2>
          <p className="section-subtitle">Each book is a chapter of my journey. Click any book to explore its story.</p>
        </div>
      </div>
      <div className="shelf-container container">
        <div className="shelf__top" />
        <div className="shelf__books">
          {BOOKS.map((book, i) => (
            <div key={book.id} className="book-wrapper" style={{animationDelay:(0.08*i)+'s'}}>
              <div
                className={'book'+(book.dark?' book--light':'')}
                role="button" tabIndex={0}
                aria-label={'Open '+book.title}
                onClick={()=>onOpen(book)}
                onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onOpen(book);}}}
              >
                <div className="book__shadow" />
                <div className="book__spine" style={{background:book.color}}>
                  <span className="book__number">{book.number}</span>
                  <span className="book__spine-title">{book.title}</span>
                </div>
                <div className="book__cover" style={{background:book.color}}>
                  <div className="book__cover-top">
                    <span className="book__icon">{icons[book.id]}</span>
                    <span className="book__cover-num">{book.number}</span>
                  </div>
                  <h3 className="book__title">{book.title}</h3>
                  <div className="book__cover-line" />
                  <span className="book__hint">Open →</span>
                </div>
                <div className="book__pages" />
              </div>
            </div>
          ))}
        </div>
        <div className="shelf__plank"><div className="shelf__plank-edge" /></div>
        <div className="shelf__legs"><div className="shelf__leg" /><div className="shelf__leg" /></div>
      </div>
      <p className="bookshelf-hint text-label">Click a book · Press Enter · Tap on mobile</p>
    </section>
  );
}

// ── Main Portfolio Component ────────────────────────────────
export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeBook, setActiveBook] = useState(null);
  const [imgErr, setImgErr] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, {passive:true});
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const scrollTo = (href) => {
    setMenuOpen(false);
    setTimeout(() => { const el = document.querySelector(href); if(el) el.scrollIntoView({behavior:'smooth'}); }, 50);
  };

  const navLinks = [
    {label:'Home', href:'#home'},
    {label:'Library', href:'#library'},
    {label:'About', href:'#about-section'},
    {label:'Contact', href:'#contact-section'},
  ];

  return (
    <>
      {/* ── Navbar ── */}
      <nav className={'navbar'+(scrolled?' navbar--scrolled':'')}>
        <div className="navbar__inner container">
          <a href="#home" className="navbar__logo" onClick={e=>{e.preventDefault();scrollTo('#home');}}>
            <span className="navbar__monogram">DP</span>
            <span className="navbar__name">Diya Prajapati</span>
          </a>
          <div className="navbar__links">
            {navLinks.map(l=>(
              <a key={l.label} href={l.href} className="navbar__link" onClick={e=>{e.preventDefault();scrollTo(l.href);}}>{l.label}</a>
            ))}
            <a href={DATA.resume} download={DATA.resumeFilename} className="btn btn-outline navbar__resume">
              <IconDl /> Resume
            </a>
          </div>
          <button className="navbar__burger" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Menu">
            {menuOpen?<IconX />:<IconMenu />}
          </button>
        </div>
      </nav>
      {menuOpen && <div className="nav-overlay" onClick={()=>setMenuOpen(false)} />}
      <div className={'nav-drawer'+(menuOpen?' nav-drawer--open':'')}>
        <div className="nav-drawer__header">
          <span className="navbar__monogram">DP</span>
          <button className="nav-drawer__close" onClick={()=>setMenuOpen(false)}><IconX /></button>
        </div>
        <div className="nav-drawer__links">
          {navLinks.map(l=>(
            <a key={l.label} href={l.href} className="nav-drawer__link" onClick={e=>{e.preventDefault();scrollTo(l.href);}}>{l.label}</a>
          ))}
          <a href={DATA.resume} download={DATA.resumeFilename} className="btn btn-primary nav-drawer__resume"><IconDl /> Download Resume</a>
        </div>
      </div>

      <main>
        {/* ── Hero ── */}
        <section id="home" className="hero">
          <div className="container hero__inner">
            <div className="hero__content">
              <p className="text-label hero__label anim-fade-up anim-delay-1">Portfolio · 2026</p>
              <h1 className="hero__name font-serif anim-fade-up anim-delay-2">{DATA.name}</h1>
              <p className="hero__tagline anim-fade-up anim-delay-3">{DATA.tagline}</p>
              <p className="hero__description anim-fade-up anim-delay-4">{DATA.description}</p>
              <div className="hero__location anim-fade-up anim-delay-4"><IconPin /><span>{DATA.location}</span></div>
              <div className="hero__actions anim-fade-up anim-delay-5">
                <a href={DATA.resume} download={DATA.resumeFilename} className="btn btn-primary"><IconDl /> Download Resume</a>
                <button className="btn btn-outline" onClick={()=>scrollTo('#library')}>Explore Library</button>
              </div>
              <div className="hero__socials anim-fade-up anim-delay-6">
                <a href={DATA.github}   target="_blank" rel="noopener noreferrer" className="hero__social-link" aria-label="GitHub"><IconGh /></a>
                <a href={DATA.linkedin} target="_blank" rel="noopener noreferrer" className="hero__social-link" aria-label="LinkedIn"><IconLi /></a>
                <a href={'mailto:'+DATA.email} className="hero__social-link" aria-label="Email"><IconMail /></a>
                <span className="hero__social-divider" />
                <a href={DATA.github} target="_blank" rel="noopener noreferrer" className="hero__github-handle">@Diyap235</a>
              </div>
            </div>
            <div className="hero__portrait-wrap anim-fade-in anim-delay-2">
              <div className="hero__portrait-frame">
                <div className="hero__portrait-bg" />
                {!imgErr
                  ? <img src={DATA.photo} alt="Diya Prajapati" className="hero__portrait-img" onError={()=>setImgErr(true)} />
                  : <div className="hero__portrait-placeholder"><span className="font-serif">DP</span><p>Add photo to<br/><code>public/diya-profile.jpg</code></p></div>
                }
              </div>
              <div className="hero__card anim-fade-up anim-delay-6">
                <div className="hero__card-dot" />
                <div>
                  <p className="hero__card-role">Software Engineer · AI &amp; Full Stack</p>
                  <p className="hero__card-org">AWS Student Builder Group Leader</p>
                </div>
              </div>
            </div>
          </div>
          <button className="hero__scroll anim-fade-in anim-delay-7" onClick={()=>scrollTo('#library')}>
            <span className="text-label">Explore my library</span>
            <IconDown />
          </button>
        </section>

        {/* ── Bookshelf ── */}
        <Bookshelf onOpen={setActiveBook} />

        {/* ── Footer ── */}
        <footer className="footer" id="contact-section">
          <div className="footer__shelf">
            <div className="footer__shelf-books" aria-hidden="true">
              {['#89947A','#B8755B','#806044','#6B7F72','#9C7E5E','#7D6B8A','#5B7A8A','#C4A882'].map((c,i)=>(
                <div key={i} className="footer__book" style={{background:c, height:(48+(i%3)*10)+'px'}} />
              ))}
            </div>
            <div className="footer__shelf-plank" />
          </div>
          <div className="container footer__inner" id="about-section">
            <div className="footer__headline">
              <h2 className="footer__title font-serif">Every great story starts somewhere.</h2>
              <p className="footer__subtext">Have an interesting idea, opportunity or project in mind? I would love to hear from you.</p>
            </div>
            <div className="footer__contact-row">
              <a href={'mailto:'+DATA.email}   className="footer__contact-link"><IconMail /><span>{DATA.email}</span></a>
              <a href={DATA.github}   target="_blank" rel="noopener noreferrer" className="footer__contact-link"><IconGh /><span>GitHub</span></a>
              <a href={DATA.linkedin} target="_blank" rel="noopener noreferrer" className="footer__contact-link"><IconLi /><span>LinkedIn</span></a>
              <span className="footer__contact-link footer__contact-link--static"><IconPin /><span>{DATA.location}</span></span>
            </div>
            <div className="footer__bottom">
              <p className="footer__credit text-label">Designed &amp; built by Diya Prajapati — 2026</p>

            </div>
          </div>
        </footer>
      </main>

      {/* ── Book Modal ── */}
      {activeBook && <BookModal book={activeBook} onClose={()=>setActiveBook(null)} />}
    </>
  );
}
