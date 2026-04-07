import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app-container">
      <main className="hero-section glass-panel">
        <h1 className="hero-title">FE Prototyping</h1>
        <p className="hero-subtitle">
          Jumpstart your modern web applications with a robust, beautiful template.
        </p>

        <div className="features-grid">
          <div className="feature-card">
            <h3>⚡ Lightning Fast</h3>
            <p>Powered by Vite for instant server start and blazing fast HMR.</p>
          </div>
          <div className="feature-card">
            <h3>🎨 Premium UI</h3>
            <p>Glassmorphism, fluid typography, and clean variables built-in.</p>
          </div>
          <div className="feature-card">
            <h3>⚛️ React + TS</h3>
            <p>Type-safe codebase ready for scalable component architecture.</p>
          </div>
        </div>

        <button 
          className="action-btn"
          onClick={() => setCount((c) => c + 1)}
        >
          Interactions: {count}
        </button>
      </main>
    </div>
  );
}

export default App;
