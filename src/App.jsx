import React, { Suspense, lazy } from 'react';
import './styles/global.css';
import './styles/components.css';

const Navbar = lazy(() => import('./components/Navbar'));
const Hero = lazy(() => import('./components/Hero'));
const Bookshelf = lazy(() => import('./components/Bookshelf'));
const Footer = lazy(() => import('./components/Footer'));

function LoadingFallback() {
  return <div style={{ backgroundColor: '#F6F2E9', minHeight: '100vh' }} />;
}

export default function App() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Bookshelf />
      </main>
      <Footer />
    </Suspense>
  );
}
