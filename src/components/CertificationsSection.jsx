import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  BookOpen,
  Calendar,
  Check,
  Copy,
  ExternalLink,
  Hash,
  Maximize2,
  X,
} from 'lucide-react';
import { certifications, certificationCategories } from '../data/portfolio';
import { EDITORIAL_EASE } from '../utils/motion';

const MONTH_INDEX = {
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  november: 10,
  december: 11,
};

const TYPE_META = {
  specialization: { label: 'Specialization', Icon: Award },
  certification: { label: 'Certification', Icon: BadgeCheck },
  badge: { label: 'Badge', Icon: Award },
  course: { label: 'Course', Icon: BookOpen },
};

const ISSUER_MONOGRAMS = [
  { match: 'oracle', mark: 'ORC', tone: '#8E5D4E' },
  { match: 'hong kong university', mark: 'HKUST', tone: '#5B7A8A' },
  { match: 'amazon web services', mark: 'AWS', tone: '#806044' },
  { match: 'ibm', mark: 'IBM', tone: '#5B7A8A' },
  { match: 'indian institute of technology', mark: 'IIT KGP', tone: '#89947A' },
  { match: 'google cloud skills boost', mark: 'GCSB', tone: '#6B7F72' },
  { match: 'google', mark: 'G', tone: '#6B7F72' },
  { match: 'duke', mark: 'DUKE', tone: '#7D6B8A' },
  { match: 'illinois', mark: 'UIUC', tone: '#9C7E5E' },
  { match: 'michigan state', mark: 'MSU', tone: '#6B7F72' },
  { match: 'university of michigan', mark: 'UM', tone: '#806044' },
  { match: 'charotar', mark: 'CHARUSAT', tone: '#B8755B' },
  { match: 'canvas credentials', mark: 'POSTMAN', tone: '#B8755B' },
  { match: 'coursera', mark: 'CRSA', tone: '#5B7A8A' },
  { match: 'learnquest', mark: 'LQ', tone: '#9C7E5E' },
  { match: 'packt', mark: 'PACKT', tone: '#7D6B8A' },
];

function getIssuerIdentity(issuer) {
  const lower = (issuer || '').toLowerCase();
  const found = ISSUER_MONOGRAMS.find((entry) => lower.includes(entry.match));
  if (found) return found;

  const words = (issuer || 'CR')
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const mark =
    words.length >= 2
      ? (words[0][0] + words[1][0]).toUpperCase()
      : (words[0] || 'CR').slice(0, 4).toUpperCase();

  return { mark, tone: '#806044' };
}

function getTypeMeta(type) {
  return TYPE_META[type] || TYPE_META.course;
}

function parseIssueDate(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return -Infinity;
  const trimmed = dateStr.trim();
  const parts = trimmed.split(/\s+/);
  if (parts.length === 2) {
    const month = MONTH_INDEX[parts[0].toLowerCase()];
    const year = parseInt(parts[1], 10);
    if (month !== undefined && !Number.isNaN(year)) {
      return year * 12 + month;
    }
  }
  const yearOnly = parseInt(trimmed, 10);
  if (!Number.isNaN(yearOnly) && trimmed.length === 4) {
    return yearOnly * 12;
  }
  return -Infinity;
}

function sortNewestFirst(items) {
  return [...items].sort((a, b) => {
    const diff = parseIssueDate(b.issueDate) - parseIssueDate(a.issueDate);
    if (diff !== 0) return diff;
    return a.title.localeCompare(b.title);
  });
}

function CertificatePlate({ cert, size = 'card' }) {
  const [imgFailed, setImgFailed] = useState(false);
  const identity = getIssuerIdentity(cert.issuer);
  const { label, Icon } = getTypeMeta(cert.type);
  const hasValidImage = Boolean(cert.image) && !imgFailed;

  useEffect(() => {
    setImgFailed(false);
  }, [cert.image]);

  if (hasValidImage) {
    return (
      <div
        className={
          'cert-plate cert-plate--image' +
          (size === 'detail' ? ' cert-plate--detail' : '')
        }
      >
        <img
          src={cert.image}
          alt={`${cert.title} certificate from ${cert.issuer}`}
          className="cert-plate__img"
          loading={size === 'detail' ? 'eager' : 'lazy'}
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={
        'cert-plate cert-plate--editorial' +
        (size === 'detail' ? ' cert-plate--detail' : '') +
        (cert.type === 'specialization' ? ' cert-plate--specialization' : '')
      }
      style={{ '--issuer-tone': identity.tone }}
      aria-hidden="true"
    >
      <div className="cert-plate__band" />
      <div className="cert-plate__inner">
        <div className="cert-plate__top">
          <span className="cert-plate__type">
            <Icon size={12} /> {label}
          </span>
          {size === 'detail' && cert.issueDate && (
            <span className="cert-plate__date">{cert.issueDate}</span>
          )}
        </div>
        <div className="cert-plate__center">
          <span className="cert-plate__monogram font-serif">
            {identity.mark}
          </span>
          <span className="cert-plate__rule" />
        </div>
        <div className="cert-plate__bottom">
          <span className="cert-plate__issuer">{cert.issuer}</span>
        </div>
      </div>
    </div>
  );
}

function ImageLightbox({ src, alt, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);

  return createPortal(
    <motion.div
      className="cert-lightbox"
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label={`Enlarged view of ${alt}`}
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
    >
      <button
        ref={closeRef}
        type="button"
        className="cert-lightbox__close"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close enlarged certificate image"
      >
        <X size={20} />
      </button>
      <motion.div
        className="cert-lightbox__frame"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 6 }}
        transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
      >
        <img src={src} alt={alt} className="cert-lightbox__img" />
      </motion.div>
    </motion.div>,
    document.body
  );
}

function CertificateDetailModal({ cert, onClose }) {
  const closeRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [detailImgFailed, setDetailImgFailed] = useState(false);

  const { label, Icon } = getTypeMeta(cert.type);
  const hasEnlargeableImage = Boolean(cert.image) && !detailImgFailed;

  useEffect(() => {
    closeRef.current?.focus();
    setCopied(false);
    setDetailImgFailed(false);
    setLightboxOpen(false);
  }, [cert]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) {
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [lightboxOpen, onClose]);

  const handleCopyId = async () => {
    if (!cert.credentialId) return;
    try {
      await navigator.clipboard.writeText(cert.credentialId);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = cert.credentialId;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
    setTimeout(() => setCopied(false), 2000);
  };

  return createPortal(
    <>
      <motion.div
        className="cert-detail-backdrop cert-detail-backdrop--motion"
        onClick={onClose}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
      />
      <motion.div
        className="cert-detail-dialog"
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-detail-title"
        initial={{ opacity: 0, y: '-47%', x: '-50%' }}
        animate={{ opacity: 1, y: '-50%', x: '-50%' }}
        exit={{ opacity: 0, y: '-48%', x: '-50%' }}
        transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
      >
        <div className="cert-detail-dialog__header">
          <div className="cert-detail-dialog__eyebrow">
            <span className="cert-type-pill">
              <Icon size={12} /> {label}
            </span>
            <span className="text-label">{cert.category}</span>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close certificate details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="cert-detail-dialog__body" data-lenis-prevent>
          <div className="cert-detail-media">
            {hasEnlargeableImage ? (
              <>
                <div className="cert-plate cert-plate--image cert-plate--detail">
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate from ${cert.issuer}`}
                    className="cert-plate__img"
                    onError={() => setDetailImgFailed(true)}
                  />
                </div>
                <button
                  type="button"
                  className="btn btn-outline cert-enlarge-btn"
                  onClick={() => setLightboxOpen(true)}
                >
                  <Maximize2 size={14} /> Enlarge Certificate
                </button>
              </>
            ) : (
              <CertificatePlate cert={cert} size="detail" />
            )}
          </div>

          <div className="cert-detail-info">
            <h3 id="cert-detail-title" className="cert-detail-title font-serif">
              {cert.title}
            </h3>
            <p className="cert-detail-issuer">{cert.issuer}</p>

            <dl className="cert-meta-list">
              <div className="cert-meta-row">
                <dt className="text-label">Category</dt>
                <dd>{cert.category}</dd>
              </div>
              <div className="cert-meta-row">
                <dt className="text-label">Type</dt>
                <dd>{label}</dd>
              </div>
              {cert.issueDate && (
                <div className="cert-meta-row">
                  <dt className="text-label">
                    <Calendar size={11} className="cert-meta-icon" /> Issued
                  </dt>
                  <dd>{cert.issueDate}</dd>
                </div>
              )}
              {cert.credentialId && (
                <div className="cert-meta-row cert-meta-row--id">
                  <dt className="text-label">
                    <Hash size={11} className="cert-meta-icon" /> Credential ID
                  </dt>
                  <dd className="cert-id-box">
                    <code className="cert-id-code">{cert.credentialId}</code>
                    <button
                      type="button"
                      className={
                        'cert-copy-btn' + (copied ? ' cert-copy-btn--copied' : '')
                      }
                      onClick={handleCopyId}
                      aria-label={
                        copied
                          ? 'Credential ID copied'
                          : 'Copy credential ID'
                      }
                    >
                      {copied ? (
                        <>
                          <Check size={13} /> Copied
                        </>
                      ) : (
                        <>
                          <Copy size={13} /> Copy
                        </>
                      )}
                    </button>
                  </dd>
                </div>
              )}
            </dl>

            {Array.isArray(cert.skills) && cert.skills.length > 0 && (
              <div className="cert-detail-skills">
                <p className="text-label cert-detail-skills__label">Skills</p>
                <div className="tech-tags">
                  {cert.skills.map((skill) => (
                    <span key={skill} className="tag tag--sage">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="cert-detail-actions">
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <ExternalLink size={14} /> View Credential
                </a>
              )}
              <button
                type="button"
                className="btn btn-outline"
                onClick={onClose}
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {lightboxOpen && hasEnlargeableImage && (
          <ImageLightbox
            key="cert-lightbox"
            src={cert.image}
            alt={`${cert.title} certificate from ${cert.issuer}`}
            onClose={() => setLightboxOpen(false)}
          />
        )}
      </AnimatePresence>
    </>,
    document.body
  );
}

function CertificateCard({ cert, onSelect, variant = 'grid' }) {
  const { label } = getTypeMeta(cert.type);
  const isSpecialization = cert.type === 'specialization';

  return (
    <button
      type="button"
      className={
        'cert-card' +
        (isSpecialization ? ' cert-card--specialization' : '') +
        (variant === 'featured' ? ' cert-card--featured' : '')
      }
      onClick={(e) => onSelect(cert, e.currentTarget)}
      aria-label={`View details for ${cert.title} by ${cert.issuer}`}
    >
      {variant === 'grid' && <CertificatePlate cert={cert} size="card" />}

      <div className="cert-card__body">
        <div className="cert-card__meta">
          <span
            className={
              'cert-card__type' +
              (isSpecialization ? ' cert-card__type--spec' : '')
            }
          >
            {label}
          </span>
          {cert.issueDate && (
            <span className="cert-card__date">{cert.issueDate}</span>
          )}
        </div>

        <h4 className="cert-card__title font-serif">{cert.title}</h4>
        <p className="cert-card__issuer">{cert.issuer}</p>

        {variant === 'grid' &&
          Array.isArray(cert.skills) &&
          cert.skills.length > 0 && (
            <div className="cert-card__skills">
              {cert.skills.map((skill) => (
                <span key={skill} className="cert-skill-chip">
                  {skill}
                </span>
              ))}
            </div>
          )}

        <div className="cert-card__footer">
          <span className="cert-card__id-note">
            {cert.credentialId ? 'ID on file' : cert.category}
          </span>
          <span className="cert-card__action">Inspect →</span>
        </div>
      </div>
    </button>
  );
}

export default function CertificationsSection({ onNestedModalChange }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCert, setSelectedCert] = useState(null);
  const lastTriggerRef = useRef(null);

  useEffect(() => {
    onNestedModalChange?.(Boolean(selectedCert));
    return () => onNestedModalChange?.(false);
  }, [selectedCert, onNestedModalChange]);

  const sortedAll = useMemo(() => sortNewestFirst(certifications), []);

  const categories = useMemo(() => {
    const ordered = [...certificationCategories];
    for (const cert of certifications) {
      if (cert.category && !ordered.includes(cert.category)) {
        ordered.push(cert.category);
      }
    }
    return ordered.map((name) => ({
      name,
      count: certifications.filter((c) => c.category === name).length,
    }));
  }, []);

  const featuredCerts = useMemo(
    () => sortNewestFirst(certifications.filter((c) => c.featured)),
    []
  );

  const visibleCerts = useMemo(() => {
    if (activeCategory === 'All') return sortedAll;
    return sortedAll.filter((cert) => cert.category === activeCategory);
  }, [activeCategory, sortedAll]);

  const handleOpenCert = (cert, triggerEl) => {
    lastTriggerRef.current = triggerEl;
    setSelectedCert(cert);
  };

  const handleCloseCert = () => {
    setSelectedCert(null);
    const trigger = lastTriggerRef.current;
    if (trigger) {
      requestAnimationFrame(() => trigger.focus());
    }
  };

  return (
    <div className="modal-content certs-content">
      <div className="certs-intro">
        <p className="modal-lead">
          A curated archive of verified courses, specializations, cloud
          certifications, and student leadership badges across engineering, AI,
          data, and community building.
        </p>
        <div className="certs-summary-row">
          <div className="certs-stat">
            <span className="certs-stat__value font-serif">
              {certifications.length}
            </span>
            <span className="text-label">Total Records</span>
          </div>
          <div className="certs-stat__divider" />
          <div className="certs-stat">
            <span className="certs-stat__value font-serif">
              {categories.filter((c) => c.count > 0).length}
            </span>
            <span className="text-label">Categories</span>
          </div>
          <div className="certs-stat__divider" />
          <div className="certs-stat">
            <span className="certs-stat__value font-serif">
              {certifications.filter((c) => c.type === 'specialization').length}
            </span>
            <span className="text-label">Specialization</span>
          </div>
        </div>
      </div>

      {activeCategory === 'All' && featuredCerts.length > 0 && (
        <section
          className="certs-featured"
          aria-labelledby="certs-featured-heading"
        >
          <div className="certs-section-head">
            <h3
              id="certs-featured-heading"
              className="modal-h3 certs-section-head__title"
            >
              Selected Highlights
            </h3>
            <span className="text-label">{featuredCerts.length} Milestones</span>
          </div>
          <div className="certs-featured__grid">
            {featuredCerts.map((cert) => (
              <CertificateCard
                key={`featured-${cert.id}`}
                cert={cert}
                onSelect={handleOpenCert}
                variant="featured"
              />
            ))}
          </div>
        </section>
      )}

      <section
        className="certs-catalog"
        aria-labelledby="certs-catalog-heading"
      >
        <div className="certs-section-head">
          <h3
            id="certs-catalog-heading"
            className="modal-h3 certs-section-head__title"
          >
            {activeCategory === 'All' ? 'Complete Archive' : activeCategory}
          </h3>
          <span className="text-label">
            {visibleCerts.length}{' '}
            {visibleCerts.length === 1 ? 'Entry' : 'Entries'} · Newest First
          </span>
        </div>

        <div
          className="certs-filters"
          role="group"
          aria-label="Filter certifications by category"
        >
          <button
            type="button"
            className={
              'cert-filter-btn' +
              (activeCategory === 'All' ? ' cert-filter-btn--active' : '')
            }
            aria-pressed={activeCategory === 'All'}
            onClick={() => setActiveCategory('All')}
          >
            <span>All Certifications</span>
            <span className="cert-filter-btn__count">
              {certifications.length}
            </span>
          </button>

          {categories.map((cat) => (
            <button
              key={cat.name}
              type="button"
              className={
                'cert-filter-btn' +
                (activeCategory === cat.name ? ' cert-filter-btn--active' : '')
              }
              aria-pressed={activeCategory === cat.name}
              onClick={() => setActiveCategory(cat.name)}
            >
              <span>{cat.name}</span>
              <span className="cert-filter-btn__count">{cat.count}</span>
            </button>
          ))}
        </div>

        {visibleCerts.length > 0 ? (
          <div className="certs-grid">
            {visibleCerts.map((cert) => (
              <CertificateCard
                key={cert.id}
                cert={cert}
                onSelect={handleOpenCert}
                variant="grid"
              />
            ))}
          </div>
        ) : (
          <p className="certs-empty">
            No certifications added in this category yet.
          </p>
        )}
      </section>

      <AnimatePresence>
        {selectedCert && (
          <CertificateDetailModal
            key={selectedCert.id}
            cert={selectedCert}
            onClose={handleCloseCert}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
