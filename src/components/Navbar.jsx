import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { profile } from '../data/portfolio';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Library', href: '#library' },
  { label: 'About', href: '#about-section' },
  { label: 'Contact', href: '#contact-section' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const scrollTo = (href) => {
    setMenuOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <>
      <nav className={'navbar' + (scrolled ? ' navbar--scrolled' : '')}>
        <div className="navbar__inner container">
          <a href="#home" className="navbar__logo" onClick={(e) => { e.preventDefault(); scrollTo('#home'); }}>
            <span className="navbar__monogram">DP</span>
            <span className="navbar__name">{profile.name}</span>
          </a>
          <div className="navbar__links">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="navbar__link"
                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}>
                {link.label}
              </a>
            ))}
            <a href={profile.resume} download={profile.resumeFilename} className="btn btn-outline navbar__resume">
              <Download size={14} /> Resume
            </a>
          </div>
          <button className="navbar__burger" onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="nav-overlay" onClick={() => setMenuOpen(false)} />
      )}
      <div className={'nav-drawer' + (menuOpen ? ' nav-drawer--open' : '')}>
        <div className="nav-drawer__header">
          <span className="navbar__monogram">DP</span>
          <button className="nav-drawer__close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>
        <div className="nav-drawer__links">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="nav-drawer__link"
              onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}>
              {link.label}
            </a>
          ))}
          <a href={profile.resume} download={profile.resumeFilename} className="btn btn-primary nav-drawer__resume">
            <Download size={14} /> Download Resume
          </a>
        </div>
      </div>
    </>
  );
}
