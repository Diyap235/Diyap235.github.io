import React, { useCallback, useEffect, useRef, useState } from 'react';
import { X, ExternalLink, Mail, MapPin, Download, BookOpen } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import {
  about, projects, experience, leadership,
  achievements, publications, skills, contact, profile,
} from '../data/portfolio';
import CertificationsSection from './CertificationsSection';

function AboutContent() {
  return (
    <div className="modal-content">
      <p className="modal-lead">{about.summary}</p>
      {about.bio.map((p, i) => <p key={i} className="modal-para">{p}</p>)}
      <div>
        <h3 className="modal-h3">Education</h3>
        <div className="edu-timeline">
          {about.education.map((edu, i) => (
            <div key={i} className="edu-item">
              <div className="edu-item__marker">
                <div className="edu-item__dot" />
                {i < about.education.length - 1 && <div className="edu-item__line" />}
              </div>
              <div className="edu-item__body">
                <p className="edu-item__institution">{edu.institution}</p>
                <p className="edu-item__degree">{edu.degree}</p>
                <div className="edu-item__meta">
                  <span>{edu.duration}</span>
                  <span className="tag tag--sage">{edu.grade}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectsContent() {
  return (
    <div className="modal-content">
      <p className="modal-lead">I build focused, meaningful software — from AI knowledge systems to full-stack writing tools.</p>
      {projects.map((proj) => (
        <article key={proj.id} className="project-entry">
          <div className="project-entry__header">
            <div>
              <span className="text-label">{proj.year}</span>
              <h3 className="project-entry__title">{proj.title}</h3>
              <p className="project-entry__subtitle">{proj.subtitle}</p>
            </div>
            <div className="project-entry__links">
              {proj.github && (
                <a href={proj.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <Github size={14} /> Code
                </a>
              )}
              {proj.live && (
                <a href={proj.live} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  <ExternalLink size={14} /> Live
                </a>
              )}
            </div>
          </div>
          <p className="modal-para">{proj.description}</p>
          <div className="project-detail">
            <div className="project-detail__block">
              <p className="project-detail__label text-label">Problem</p>
              <p className="project-detail__text">{proj.problem}</p>
            </div>
            <div className="project-detail__block">
              <p className="project-detail__label text-label">Implementation</p>
              <p className="project-detail__text">{proj.implementation}</p>
            </div>
            <div className="project-detail__block">
              <p className="project-detail__label text-label">Outcomes</p>
              <ul className="modal-list">
                {proj.outcomes.map((o, i) => <li key={i}>{o}</li>)}
              </ul>
            </div>
          </div>
          <div className="tech-tags">
            {proj.technologies.map((t) => <span key={t} className="tag">{t}</span>)}
          </div>
        </article>
      ))}
    </div>
  );
}

function ExperienceContent() {
  const dots = ['exp-item__dot--sage', 'exp-item__dot--terra', 'exp-item__dot--wood'];
  return (
    <div className="modal-content">
      <p className="modal-lead">My professional path spans industry internships, open source, and student community leadership.</p>
      <div className="exp-timeline">
        {experience.map((exp, i) => (
          <div key={exp.id} className="exp-item">
            <div className="exp-item__marker">
              <div className={'exp-item__dot ' + (dots[i] || dots[2])} />
              {i < experience.length - 1 && <div className="exp-item__line" />}
            </div>
            <div className="exp-item__body">
              <div className="exp-item__header">
                <span className="tag">{exp.type}</span>
                <span className="text-label">{exp.duration}</span>
              </div>
              <h3 className="exp-item__role">{exp.role}</h3>
              <p className="exp-item__org">{exp.organisation}</p>
              <ul className="modal-list">
                {exp.responsibilities.map((r, ri) => <li key={ri}>{r}</li>)}
              </ul>
              {exp.note && <p className="exp-item__note">{exp.note}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LeadershipContent() {
  return (
    <div className="modal-content">
      <p className="modal-lead">{leadership.headline}</p>
      <p className="modal-para">{leadership.description}</p>
      <div className="leadership-highlights">
        {leadership.highlights.map((h, i) => (
          <div key={i} className="highlight-card">
            <p className="highlight-card__value font-serif">{h.label}</p>
            <p className="highlight-card__desc">{h.description}</p>
          </div>
        ))}
      </div>
      <div>
        <h3 className="modal-h3">Community Initiatives</h3>
        <ul className="modal-list">
          {leadership.initiatives.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </div>
      <div className="leadership-note">
        <BookOpen size={14} />
        <p>As AWS Student Builder Group Leader at CHARUSAT, this section grows with every event and workshop we run.</p>
      </div>
    </div>
  );
}

function AchievementsContent() {
  return (
    <div className="modal-content">
      <p className="modal-lead">A collection of milestones earned through curiosity, persistence and competitive spirit.</p>
      <div className="achievements-grid">
        {achievements.map((ach, i) => (
          <div key={i} className="ach-card">
            <span className="text-label">{ach.category}</span>
            <p className="ach-card__highlight font-serif">{ach.highlight}</p>
            <p className="ach-card__title">{ach.title}</p>
            <p className="ach-card__detail">{ach.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PublicationsContent() {
  return (
    <div className="modal-content">
      <p className="modal-lead">Writing helps me think through ideas and share what I have learned with others.</p>
      {publications.map((pub, i) => (
        <article key={i} className="pub-entry">
          <span className="text-label">{pub.year} · {pub.publisher}</span>
          <h3 className="pub-entry__title">
            <a href={pub.url} target="_blank" rel="noopener noreferrer" className="pub-entry__link">
              {pub.title} <ExternalLink size={14} className="pub-entry__icon" />
            </a>
          </h3>
          <p className="modal-para">{pub.description}</p>
          <a href={pub.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <ExternalLink size={14} /> Read on AWS Builder Center
          </a>
        </article>
      ))}
    </div>
  );
}

function SkillsContent() {
  return (
    <div className="modal-content">
      <p className="modal-lead">Tools and technologies I work with confidently — from core programming to AI pipelines.</p>
      <div className="skills-groups">
        {Object.entries(skills).map(([cat, items]) => (
          <div key={cat} className="skill-group">
            <h3 className="skill-group__title text-label">{cat}</h3>
            <div className="skill-group__tags">
              {items.map((s) => <span key={s} className="tag">{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactContent() {
  return (
    <div className="modal-content">
      <p className="modal-lead">{contact.headline}</p>
      <p className="modal-para">{contact.subtext}</p>
      <div className="contact-links">
        <a href={'mailto:' + contact.email} className="contact-link">
          <div className="contact-link__icon"><Mail size={18} /></div>
          <div><p className="text-label">Email</p><p className="contact-link__value">{contact.email}</p></div>
        </a>
        <a href={contact.github} target="_blank" rel="noopener noreferrer" className="contact-link">
          <div className="contact-link__icon"><Github size={18} /></div>
          <div><p className="text-label">GitHub</p><p className="contact-link__value">@Diyap235</p></div>
        </a>
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">
          <div className="contact-link__icon"><Linkedin size={18} /></div>
          <div><p className="text-label">LinkedIn</p><p className="contact-link__value">diya-h-prajapati</p></div>
        </a>
        <div className="contact-link contact-link--static">
          <div className="contact-link__icon"><MapPin size={18} /></div>
          <div><p className="text-label">Location</p><p className="contact-link__value">{contact.location}</p></div>
        </div>
      </div>
      <div className="contact-resume">
        <p className="modal-para">Prefer to review my work on paper?</p>
        <a href={profile.resume} download={profile.resumeFilename} className="btn btn-primary">
          <Download size={14} /> Download Resume
        </a>
      </div>
    </div>
  );
}

function getSectionContent(id, onNestedModalChange) {
  if (id === 'about')          return <AboutContent />;
  if (id === 'projects')       return <ProjectsContent />;
  if (id === 'experience')     return <ExperienceContent />;
  if (id === 'leadership')     return <LeadershipContent />;
  if (id === 'achievements')   return <AchievementsContent />;
  if (id === 'publications')   return <PublicationsContent />;
  if (id === 'skills')         return <SkillsContent />;
  if (id === 'contact')        return <ContactContent />;
  if (id === 'certifications') return <CertificationsSection onNestedModalChange={onNestedModalChange} />;
  return <p className="modal-para">Coming soon.</p>;
}

export default function BookModal({ book, onClose }) {
  const closeRef = useRef(null);
  const nestedModalOpenRef = useRef(false);
  const [visible, setVisible] = useState(false);

  const handleNestedModalChange = useCallback((isOpen) => {
    nestedModalOpenRef.current = isOpen;
  }, []);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => setVisible(true));
    setTimeout(() => closeRef.current?.focus(), 150);

    const onKey = (e) => {
      if (e.key === 'Escape' && !e.defaultPrevented && !nestedModalOpenRef.current) {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 300);
  };

  const isWide = book.section === 'certifications';

  return (
    <div className="modal-root">
      <div
        className={'modal-backdrop' + (visible ? ' modal-backdrop--visible' : '')}
        onClick={handleClose}
        aria-hidden="true"
      />
      <div
        className={
          'modal-panel' +
          (isWide ? ' modal-panel--wide' : '') +
          (visible ? ' modal-panel--visible' : '')
        }
        role="dialog"
        aria-modal="true"
        aria-label={book.title + ' section'}
      >
        <div className="modal-panel__header">
          <div className="modal-panel__header-inner">
            <div>
              <span className="text-label modal-panel__num">{book.number}</span>
              <h2 className="modal-panel__title font-serif">{book.title}</h2>
              {book.subtitle && (
                <p className="modal-panel__subtitle">{book.subtitle}</p>
              )}
            </div>
            <button ref={closeRef} className="modal-close" onClick={handleClose} aria-label="Close">
              <X size={18} />
            </button>
          </div>
          <div className="modal-panel__accent" style={{ background: book.color }} />
        </div>
        <div className="modal-panel__body">
          {getSectionContent(book.section, handleNestedModalChange)}
        </div>
      </div>
    </div>
  );
}
