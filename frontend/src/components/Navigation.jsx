import React from 'react';
import { useBlog } from '../context/BlogContext';

export const Navigation = ({ currentView, setCurrentView }) => {
  const { theme, toggleTheme } = useBlog();

  return (
    <nav className="nav-header">
      <div className="nav-container">
        <div className="nav-logo" onClick={() => setCurrentView('home')} style={{ cursor: 'pointer' }}>
          <svg
            width="28"
            height="28"
            viewBox="0 0 100 100"
            fill="none"
            style={{ filter: 'drop-shadow(0 0 8px var(--accent-cyan-glow))' }}
          >
            <path
              fill="url(#logo-grad)"
              d="M20,20 C40,10 60,10 80,20 C90,40 90,60 80,80 C60,90 40,90 20,80 C10,60 10,40 20,20 Z"
            />
            <path
              fill="#ffffff"
              opacity="0.3"
              d="M30,30 C45,25 55,25 70,30 C80,45 80,55 70,70 C55,80 45,80 30,70 C20,55 20,45 30,30 Z"
            />
            <defs>
              <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--accent-indigo)" />
                <stop offset="50%" stopColor="var(--accent-purple)" />
                <stop offset="100%" stopColor="var(--accent-cyan)" />
              </linearGradient>
            </defs>
          </svg>
          <span>AURA</span>
        </div>

        <ul className="nav-links">
          <li
            className={`nav-link ${currentView === 'home' ? 'active' : ''}`}
            onClick={() => setCurrentView('home')}
          >
            Explore
          </li>
          <li
            className={`nav-link ${currentView === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCurrentView('dashboard')}
          >
            Creator Studio
          </li>
          <li
            className={`nav-link ${currentView === 'create' ? 'active' : ''}`}
            onClick={() => setCurrentView('create')}
            style={{
              background: 'var(--accent-purple-glow)',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              color: 'var(--accent-purple)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Write Post
          </li>
          <li className="nav-link" onClick={toggleTheme} style={{ display: 'flex', alignItems: 'center' }}>
            {theme === 'dark' ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};
