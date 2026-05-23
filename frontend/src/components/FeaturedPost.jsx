import React from 'react';

export const FeaturedPost = ({ post, onRead }) => {
  if (!post) return null;

  return (
    <section className="featured-section glass-panel animate-fade-in">
      <div className="featured-content">
        <span className="category-badge">{post.category}</span>
        <h1 className="featured-title">{post.title}</h1>
        <p className="featured-desc">{post.subtitle}</p>
        
        <div className="post-meta">
          <div className="meta-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>{post.author}</span>
          </div>
          <div className="meta-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>{new Date(post.publishDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <div className="meta-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <span>{post.views} views</span>
          </div>
        </div>

        <button className="glass-btn glass-btn-primary" style={{ width: 'fit-content', marginTop: '10px' }} onClick={() => onRead(post.id)}>
          Read Feature
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ transition: 'transform 0.2s' }}
          >
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </div>

      <div className="featured-image-container">
        {/* We use an elegant dynamic SVG illustration representing digital structure, which acts as a futuristic high-end asset! */}
        <svg width="100%" height="100%" viewBox="0 0 400 400" fill="none" className="featured-image-placeholder">
          <rect width="400" height="400" fill="url(#bg-gradient)" />
          <g transform="translate(40, 40)" stroke="url(#grid-gradient)" strokeWidth="1" opacity="0.15">
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={`h-${i}`} x1="0" y1={i * 40} x2="320" y2={i * 40} />
            ))}
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={`v-${i}`} x1={i * 40} y1="0" x2={i * 40} y2="320" />
            ))}
          </g>
          <circle cx="200" cy="200" r="80" fill="url(#core-glow)" opacity="0.3" style={{ filter: 'blur(30px)' }} />
          <path d="M120,250 C160,180 200,120 280,180" stroke="url(#line-glow)" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
          <path d="M120,170 C180,240 220,160 280,220" stroke="url(#cyan-glow)" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          <circle cx="280" cy="180" r="8" fill="var(--accent-purple)" />
          <circle cx="120" cy="170" r="6" fill="var(--accent-cyan)" />
          <circle cx="200" cy="200" r="100" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          <circle cx="200" cy="200" r="140" stroke="rgba(255,255,255,0.02)" strokeWidth="1" strokeDasharray="5 5" />
          <defs>
            <linearGradient id="bg-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0c0f24" />
              <stop offset="100%" stopColor="#1e1338" />
            </linearGradient>
            <linearGradient id="grid-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--accent-cyan)" />
              <stop offset="100%" stopColor="var(--accent-purple)" />
            </linearGradient>
            <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--accent-cyan)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <linearGradient id="line-glow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--accent-purple)" />
              <stop offset="100%" stopColor="var(--accent-indigo)" />
            </linearGradient>
            <linearGradient id="cyan-glow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--accent-cyan)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
};
