import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { books } from '../data/portfolio';
import BookModal from './BookModal';
import {
  EDITORIAL_EASE,
  VIEWPORT_ONCE,
  bookItemVariants,
  shelfContainerVariants,
  subtleReveal,
} from '../utils/motion';

const bookIcons = {
  about: '◈', projects: '◉', experience: '◎',
  leadership: '◆', achievements: '★', publications: '◐',
  skills: '◧', contact: '◇', certifications: '✦',
};

function Book({ book, onOpen }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen(book);
    }
  };

  return (
    <motion.div className="book-wrapper" variants={bookItemVariants}>
      <div
        className={'book' + (book.id === 'contact' ? ' book--light' : '')}
        role="button"
        tabIndex={0}
        aria-label={'Open ' + book.title + ' section'}
        title={book.subtitle || book.title}
        onClick={() => onOpen(book)}
        onKeyDown={handleKeyDown}
        style={{ '--book-bg': book.color }}
      >
        <div className="book__shadow" />
        <div className="book__spine" style={{ background: book.color }}>
          <span className="book__number">{book.number}</span>
          <span className="book__spine-title">{book.spine}</span>
        </div>
        <div className="book__cover" style={{ background: book.color }}>
          <div className="book__cover-top">
            <span className="book__icon">{bookIcons[book.id]}</span>
            <span className="book__cover-num">{book.number}</span>
          </div>
          <h3 className="book__title">{book.title}</h3>
          <div className="book__cover-line" />
          <span className="book__hint">Open →</span>
        </div>
        <div className="book__pages" />
      </div>
    </motion.div>
  );
}

export default function Bookshelf() {
  const [activeBook, setActiveBook] = useState(null);

  return (
    <section id="library" className="bookshelf-section">
      <div className="container">
        <motion.div
          className="bookshelf-header"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <motion.p className="text-label" variants={subtleReveal} custom={0}>
            Digital Library
          </motion.p>
          <motion.h2
            className="section-title bookshelf-header__title"
            variants={subtleReveal}
            custom={0.07}
          >
            My professional library
          </motion.h2>
          <motion.p
            className="section-subtitle"
            variants={subtleReveal}
            custom={0.14}
          >
            Each book is a chapter of my journey. Click any book to explore its story.
          </motion.p>
        </motion.div>
      </div>

      <motion.div
        className="shelf-container container"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
      >
        <div className="shelf__top" />
        <motion.div
          className="shelf__books"
          data-lenis-prevent-wheel
          variants={shelfContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          {books.map((book) => (
            <Book key={book.id} book={book} onOpen={setActiveBook} />
          ))}
        </motion.div>
        <div className="shelf__plank">
          <div className="shelf__plank-edge" />
        </div>
        <div className="shelf__legs">
          <div className="shelf__leg" />
          <div className="shelf__leg" />
        </div>
      </motion.div>

      <motion.p
        className="bookshelf-hint text-label"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.5, delay: 0.2, ease: EDITORIAL_EASE }}
      >
        Click a book · Press Enter · Tap on mobile
      </motion.p>

      <AnimatePresence>
        {activeBook && (
          <BookModal
            key={activeBook.id}
            book={activeBook}
            onClose={() => setActiveBook(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
