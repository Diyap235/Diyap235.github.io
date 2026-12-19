import React, { useCallback, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { X, ExternalLink, Mail, MapPin, Download, BookOpen } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import {
  about, projects, experience, leadership,
  achievements, publications, skills, contact, profile,
} from '../data/portfolio';
import CertificationsSection from './CertificationsSection';
import { EDITORIAL_EASE } from '../utils/motion';

const chapterItem = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay, ease: EDITORIAL_EASE },
});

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
      {projects.map((proj, index) => (
        <motion.article
          key={proj.id}
          className="project-entry"
          {...chapterItem(0.06 + index * 0.08)}
        >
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
        </motion.article>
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
      <div className="pub-list">
        {publications.map((pub, i) => {
          const issueNum = String(i + 1).padStart(2, '0');
          const displayDate = pub.publishedDate || pub.year;
          const coverTone = pub.coverTone || '#7D6B8A';

          return (
            <motion.article
              key={pub.id || pub.url}
              className="pub-card"
              {...chapterItem(0.05 + i * 0.08)}
            >
              <a
                href={pub.url}
                target="_blank"
                rel="noopener noreferrer"
                className="pub-cover"
                style={{ '--pub-tone': coverTone }}
                aria-label={`Read ${pub.title} on ${pub.publisher}`}
              >
                <div className="pub-cover__band" />
                <div className="pub-cover__inner">
                  <div className="pub-cover__top">
                    <span className="pub-cover__label">
                      {pub.coverLabel || pub.publisher}
                    </span>
                    <span className="pub-cover__issue">No. {issueNum}</span>
                  </div>
                  <p className="pub-cover__title font-serif">{pub.title}</p>
                  <div className="pub-cover__bottom">
                    <span>{pub.publisher}</span>
                    <span>{displayDate}</span>
                  </div>
                </div>
              </a>

              <div className="pub-card__body">
                <div className="pub-card__meta">
                  <span className="text-label">
                    {pub.publisher} · {displayDate}
                  </span>
                  {pub.lastModified && (
                    <span className="pub-card__updated">
                      Updated {pub.lastModified}
                    </span>
                  )}
                </div>

                <h3 className="pub-entry__title">
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pub-entry__link"
                  >
                    {pub.title} <ExternalLink size={14} className="pub-entry__icon" />
                  </a>
                </h3>

                <p className="modal-para">{pub.description}</p>

                {Array.isArray(pub.topics) && pub.topics.length > 0 && (
                  <div className="tech-tags">
                    {pub.topics.map((topic) => (
                      <span key={topic} className="tag">{topic}</span>
                    ))}
                  </div>
                )}

                {Array.isArray(pub.highlights) && pub.highlights.length > 0 && (
                  <details className="pub-highlights">
                    <summary className="pub-highlights__summary text-label">
                      Topics Covered ({pub.highlights.length})
                    </summary>
                    <ul className="modal-list pub-highlights__list">
                      {pub.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </details>
                )}

                <div className="pub-card__footer">
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline pub-card__cta"
                  >
                    <ExternalLink size={14} /> Read Article
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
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
  const previousFocusRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const nestedModalOpenRef = useRef(false);
  const lenis = useLenis();

  onCloseRef.current = onClose;

  const handleNestedModalChange = useCallback((isOpen) => {
    nestedModalOpenRef.current = isOpen;
  }, []);

  useEffect(() => {
    previousFocusRef.current = document.activeElement;
    document.body.style.overflow = 'hidden';
    lenis?.stop();

    const focusTimer = setTimeout(() => closeRef.current?.focus(), 140);

    const onKey = (e) => {
      if (e.key === 'Escape' && !e.defaultPrevented && !nestedModalOpenRef.current) {
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = '';
      lenis?.start();
      window.removeEventListener('keydown', onKey);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [lenis]);

  const isWide = book.section === 'certifications';

  return (
    <div className="modal-root" data-lenis-prevent>
      <motion.div
        className="modal-backdrop modal-backdrop--motion"
        onClick={onClose}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
      />
      <motion.div
        className={'modal-panel modal-panel--motion' + (isWide ? ' modal-panel--wide' : '')}
        role="dialog"
        aria-modal="true"
        aria-label={book.title + ' section'}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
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
            <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close">
              <X size={18} />
            </button>
          </div>
          <div className="modal-panel__accent" style={{ background: book.color }} />
        </div>
        <motion.div
          className="modal-panel__body"
          data-lenis-prevent
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.08, ease: EDITORIAL_EASE }}
        >
          {getSectionContent(book.section, handleNestedModalChange)}
        </motion.div>
      </motion.div>
    </div>
  );
}
