import React from 'react';
import { MotionConfig } from 'framer-motion';
import SmoothScrollProvider from './components/SmoothScrollProvider';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Bookshelf from './components/Bookshelf';
import Footer from './components/Footer';
import './styles/global.css';
import './styles/components.css';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <Navbar />
        <main>
          <Hero />
          <Bookshelf />
        </main>
        <Footer />
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
