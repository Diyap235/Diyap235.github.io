import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { contact } from '../data/portfolio';
import { EDITORIAL_EASE, VIEWPORT_ONCE, subtleReveal } from '../utils/motion';

const bookColors = ['#89947A','#B8755B','#806044','#6B7F72','#9C7E5E','#7D6B8A','#5B7A8A','#C4A882','#8E5D4E'];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer" id="contact-section">
      <motion.div
        className="footer__shelf"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
      >
        <div className="footer__shelf-books" aria-hidden="true">
          {bookColors.map((color, i) => (
            <div key={i} className="footer__book" style={{ background: color, height: (48 + (i % 3) * 10) + 'px' }} />
          ))}
        </div>
        <div className="footer__shelf-plank" />
      </motion.div>

      <motion.div
        className="container footer__inner"
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
      >
        <motion.div className="footer__headline" variants={subtleReveal} custom={0.04}>
          <h2 className="footer__title font-serif" id="about-section">{contact.headline}</h2>
          <p className="footer__subtext">{contact.subtext}</p>
        </motion.div>

        <motion.div className="footer__contact-row" variants={subtleReveal} custom={0.12}>
          <a href={'mailto:' + contact.email} className="footer__contact-link">
            <Mail size={16} /><span>{contact.email}</span>
          </a>
          <a href={contact.github} target="_blank" rel="noopener noreferrer" className="footer__contact-link">
            <Github size={16} /><span>GitHub</span>
          </a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="footer__contact-link">
            <Linkedin size={16} /><span>LinkedIn</span>
          </a>
          <span className="footer__contact-link footer__contact-link--static">
            <MapPin size={16} /><span>{contact.location}</span>
          </span>
        </motion.div>

        <motion.div className="footer__bottom" variants={subtleReveal} custom={0.18}>
          <p className="footer__credit text-label">Designed &amp; built by Diya Prajapati — {year}</p>
          <p className="footer__love text-label">Made with ♥ in Vadodara</p>
        </motion.div>
      </motion.div>
    </footer>
  );
}
