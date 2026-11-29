import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

const App = () => {
  return (
    <div style={{ 
      backgroundColor: '#F6F2E9',
      minHeight: '100vh',
      padding: '60px 40px',
      fontFamily: 'serif',
      color: '#28251F'
    }}>
      <h1 style={{ fontSize: '72px', marginBottom: '20px', fontWeight: 'normal' }}>
        Diya Prajapati
      </h1>
      
      <p style={{ fontSize: '24px', fontStyle: 'italic', color: '#B8755B', marginBottom: '30px' }}>
        Building technology. Leading communities. Creating impact.
      </p>
      
      <p style={{ fontSize: '18px', lineHeight: '1.8', maxWidth: '700px', marginBottom: '40px', color: '#777267' }}>
        Computer Science undergraduate, software developer and AWS Student Builder Group Leader. 
        Curious about technology, people and building meaningful things.
      </p>

      <div style={{ marginTop: '60px' }}>
        <p style={{ fontSize: '16px', marginBottom: '20px' }}>
          <strong>Location:</strong> Vadodara, Gujarat, India
        </p>
        
        <p style={{ fontSize: '16px', marginBottom: '20px' }}>
          <strong>Email:</strong> <a href="mailto:diyap2359@gmail.com" style={{ color: '#B8755B' }}>diyap2359@gmail.com</a>
        </p>
        
        <p style={{ fontSize: '16px', marginBottom: '20px' }}>
          <strong>GitHub:</strong> <a href="https://github.com/Diyap235" target="_blank" rel="noopener noreferrer" style={{ color: '#B8755B' }}>github.com/Diyap235</a>
        </p>
        
        <p style={{ fontSize: '16px' }}>
          <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/diya-h-prajapati/" target="_blank" rel="noopener noreferrer" style={{ color: '#B8755B' }}>linkedin.com/in/diya-h-prajapati</a>
        </p>
      </div>

      <div style={{ marginTop: '60px', paddingTop: '40px', borderTop: '1px solid #D4CCB8', maxWidth: '700px' }}>
        <h2 style={{ fontSize: '32px', marginBottom: '20px', fontWeight: 'normal' }}>Experience</h2>
        
        <div style={{ marginBottom: '40px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '5px' }}>AWS Student Builder Group Leader</h3>
          <p style={{ fontSize: '16px', color: '#777267', marginBottom: '10px' }}>September 2026 – Present</p>
          <p style={{ fontSize: '16px', lineHeight: '1.6' }}>Lead the student technology community at CHARUSAT. Shape community initiatives and lead planning and execution of workshops, hackathons, and bootcamps.</p>
        </div>

        <div style={{ marginBottom: '40px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '5px' }}>Software Engineer Intern — AI & Full Stack</h3>
          <p style={{ fontSize: '16px', color: '#777267', marginBottom: '10px' }}>May 2026 – June 2026 | Space-O Technologies</p>
          <p style={{ fontSize: '16px', lineHeight: '1.6' }}>Independently developed Lumora — an internal AI-powered knowledge assistant using Python, FastAPI, React, ChromaDB and Groq API.</p>
        </div>

        <div>
          <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '5px' }}>Open Source Contributor</h3>
          <p style={{ fontSize: '16px', color: '#777267', marginBottom: '10px' }}>July 2025 – October 2025 | GirlScript Summer of Code (GSSOC)</p>
          <p style={{ fontSize: '16px', lineHeight: '1.6' }}>Delivered 32+ merged pull requests to an open-source Job Portal. Improved interface consistency, responsiveness and user experience.</p>
        </div>
      </div>

      <div style={{ marginTop: '60px', paddingTop: '40px', borderTop: '1px solid #D4CCB8', maxWidth: '700px' }}>
        <h2 style={{ fontSize: '32px', marginBottom: '20px', fontWeight: 'normal' }}>Skills</h2>
        
        <div style={{ marginBottom: '20px' }}>
          <strong>Programming:</strong> C, C++, Python, JavaScript, SQL
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <strong>AI & Data:</strong> RAG, NLP, ChromaDB, Sentence Transformers, LLM APIs, Machine Learning
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <strong>Development:</strong> React, Node.js, FastAPI, MongoDB, REST APIs
        </div>
        
        <div>
          <strong>CS Fundamentals:</strong> Data Structures & Algorithms, OOP, DBMS, Operating Systems
        </div>
      </div>

      <div style={{ marginTop: '60px', paddingTop: '40px', borderTop: '1px solid #D4CCB8', textAlign: 'center', color: '#A09A8E', fontSize: '14px' }}>
        <p>© 2026 Diya Prajapati. All rights reserved.</p>
      </div>
    </div>
  );
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
