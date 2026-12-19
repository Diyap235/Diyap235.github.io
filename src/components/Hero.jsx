import React, { useState } from 'react';
import { MapPin, Mail, Download, ChevronDown } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { profile } from '../data/portfolio';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  const scrollToLibrary = () => {
    document.getElementById('library')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="text-label hero__label anim-fade-up anim-delay-1">
            Portfolio · {new Date().getFullYear()}
          </p>
          <h1 className="hero__name font-serif anim-fade-up anim-delay-2">
            {profile.name}
          </h1>
          <p className="hero__tagline anim-fade-up anim-delay-3">
            {profile.tagline}
          </p>
          <p className="hero__description anim-fade-up anim-delay-4">
            {profile.description}
          </p>
          <div className="hero__location anim-fade-up anim-delay-5">
            <MapPin size={13} />
            <span>{profile.location}</span>
          </div>
          <div className="hero__actions anim-fade-up anim-delay-5">
            <a href={profile.resume} download={profile.resumeFilename} className="btn btn-primary">
              <Download size={15} /> Download Resume
            </a>
            <button className="btn btn-outline" onClick={scrollToLibrary}>
              Explore Library
            </button>
          </div>
          <div className="hero__socials anim-fade-up anim-delay-6">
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
          </div>
        </div>

        <div className="hero__portrait-wrap anim-fade-in anim-delay-2">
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
          <div className="hero__card anim-fade-up anim-delay-6">
            <div className="hero__card-dot" />
            <div>
              <p className="hero__card-role">Software Engineer · AI &amp; Full Stack</p>
              <p className="hero__card-org">AWS Student Builder Group Leader</p>
            </div>
          </div>
        </div>
      </div>

      <button className="hero__scroll anim-fade-in anim-delay-7" onClick={scrollToLibrary} aria-label="Scroll to library">
        <span className="text-label">Explore my library</span>
        <ChevronDown size={18} className="hero__scroll-icon" />
      </button>
    </section>
  );
}
