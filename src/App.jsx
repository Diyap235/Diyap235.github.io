import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Bookshelf from './components/Bookshelf';
import Footer from './components/Footer';
import './styles/global.css';
import './styles/components.css';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Bookshelf />
      </main>
      <Footer />
    </>
  );
}
