import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { MapPin, Mail, Download, ChevronDown } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { profile } from '../data/portfolio';
import { EDITORIAL_EASE } from '../utils/motion';

const heroItem = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: EDITORIAL_EASE },
});

export default function Hero() {
  const [imgError, setImgError] = useState(false);
  const lenis = useLenis();

  const scrollToLibrary = () => {
    const el = document.getElementById('library');
    if (!el) return;
    if (window.location.hash !== '#library') {
      window.history.pushState(null, '', '#library');
    }
    if (lenis) {
      lenis.scrollTo(el, { duration: 1.0 });
    } else {
      el.scrollIntoView({ behavior: 'auto' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <motion.h1 className="hero__name font-serif" {...heroItem(0.05)}>
            {profile.name}
          </motion.h1>
          <motion.p className="hero__tagline" {...heroItem(0.14)}>
            {profile.tagline}
          </motion.p>
          <motion.p className="hero__description" {...heroItem(0.22)}>
            {profile.description}
          </motion.p>
          <motion.div className="hero__location" {...heroItem(0.28)}>
            <MapPin size={13} />
            <span>{profile.location}</span>
          </motion.div>
          <motion.div className="hero__actions" {...heroItem(0.32)}>
            <a href={profile.resume} download={profile.resumeFilename} className="btn btn-primary">
              <Download size={15} /> Download Resume
            </a>
            <button type="button" className="btn btn-outline" onClick={scrollToLibrary}>
              Explore Library
            </button>
          </motion.div>
          <motion.div className="hero__socials" {...heroItem(0.38)}>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hero__social-link" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hero__social-link" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href={'mailto:' + profile.email} className="hero__social-link" aria-label="Email">
              <Mail size={18} />
            </a>
            <span className="hero__social-divider" />
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hero__github-handle">
              @Diyap235
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero__portrait-wrap"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: EDITORIAL_EASE }}
        >
          <div className="hero__portrait-frame">
            <div className="hero__portrait-bg" />
            {!imgError ? (
              <img
                src={profile.photo}
                alt="Diya Prajapati"
                className="hero__portrait-img"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="hero__portrait-placeholder">
                <span className="font-serif">DP</span>
                <p>Add photo to<br /><code>public/diya-profile.jpg</code></p>
              </div>
            )}
          </div>
          <motion.div
            className="hero__card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36, ease: EDITORIAL_EASE }}
          >
            <div className="hero__card-dot" />
            <div>
              <p className="hero__card-role">Software Engineer · AI &amp; Full Stack</p>
              <p className="hero__card-org">AWS Student Builder Group Leader</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        className="hero__scroll"
        onClick={scrollToLibrary}
        aria-label="Scroll to library"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.55, ease: EDITORIAL_EASE }}
      >
        <span className="text-label">Explore my library</span>
        <ChevronDown size={18} className="hero__scroll-icon" />
      </motion.button>
    </section>
  );
}
