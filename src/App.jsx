import React from 'react';
import './styles/global.css';

export default function App() {
  return (
    <div style={{ 
      width: '100%',
      minHeight: '100vh',
      backgroundColor: '#F6F2E9',
      color: '#28251F',
      padding: '40px 20px',
      fontFamily: 'serif'
    }}>
      <h1 style={{ fontSize: '64px', marginBottom: '20px' }}>Diya Prajapati</h1>
      <p style={{ fontSize: '20px', marginBottom: '40px' }}>Building technology. Leading communities. Creating impact.</p>
      <p style={{ fontSize: '16px', lineHeight: '1.6', maxWidth: '600px' }}>
        Computer Science undergraduate, software developer and AWS Student Builder Group Leader. 
        Curious about technology, people and building meaningful things.
      </p>
      <div style={{ marginTop: '40px', fontSize: '14px', color: '#777267' }}>
        <p>✓ React is working! Basic portfolio loaded.</p>
      </div>
    </div>
  );
}
