import React, { useState } from 'react';
import { books } from '../data/portfolio';
import BookModal from './BookModal';

const bookIcons = {
  about: '◈', projects: '◉', experience: '◎',
  leadership: '◆', achievements: '★', publications: '◐',
  skills: '◧', contact: '◇', certifications: '✦',
};

function Book({ book, index, onOpen }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(book); }
  };

  return (
    <div
      className="book-wrapper"
      style={{ animationDelay: (0.1 + index * 0.07) + 's' }}
    >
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
    </div>
  );
}

export default function Bookshelf() {
  const [activeBook, setActiveBook] = useState(null);

  return (
    <section id="library" className="bookshelf-section">
      <div className="container">
        <div className="bookshelf-header scroll-reveal">
          <p className="text-label">Digital Library</p>
          <h2 className="section-title bookshelf-header__title">My professional library</h2>
          <p className="section-subtitle">
            Each book is a chapter of my journey. Click any book to explore its story.
          </p>
        </div>
      </div>

      <div className="shelf-container container">
        <div className="shelf__top" />
        <div className="shelf__books">
          {books.map((book, index) => (
            <Book key={book.id} book={book} index={index} onOpen={setActiveBook} />
          ))}
        </div>
        <div className="shelf__plank">
          <div className="shelf__plank-edge" />
        </div>
        <div className="shelf__legs">
          <div className="shelf__leg" />
          <div className="shelf__leg" />
        </div>
      </div>

      <p className="bookshelf-hint text-label">Click a book · Press Enter · Tap on mobile</p>

      {activeBook && (
        <BookModal book={activeBook} onClose={() => setActiveBook(null)} />
      )}
    </section>
  );
}
