import React, { useState } from 'react';
import { useBlog } from '../context/BlogContext';

export const BlogGrid = ({ onRead }) => {
  const { posts, activeTab, setActiveTab } = useBlog();
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['ALL', 'TECH', 'DESIGN', 'LIFESTYLE'];

  // Filter posts by category and search query
  const filteredPosts = posts.filter((post) => {
    const matchesCategory = activeTab === 'ALL' || post.category === activeTab;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch && post.status !== 'DRAFT';
  });

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      <div className="filters-container">
        <div className="category-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`tab-btn ${activeTab === cat ? 'active' : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="search-input-wrapper">
          <input
            type="text"
            className="search-input"
            placeholder="Search topics, tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--text-muted)"
            strokeWidth="2.5"
            style={{ position: 'absolute', right: '15px', top: '12px' }}
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <div
          className="glass-panel"
          style={{
            padding: '60px',
            textAlign: 'center',
            color: 'var(--text-secondary)',
            fontSize: '1.1rem'
          }}
        >
          No matching stories found. Check back later or adjust your keywords!
        </div>
      ) : (
        <div className="blog-grid">
          {filteredPosts.map((post) => (
            <article key={post.id} className="blog-card glass-panel glass-panel-hover">
              <div className="card-img-wrapper" onClick={() => onRead(post.id)} style={{ cursor: 'pointer' }}>
                <svg width="100%" height="100%" viewBox="0 0 350 200" fill="none" className="card-img">
                  <rect width="350" height="200" fill="url(#card-bg)" />
                  <circle cx="175" cy="100" r="60" fill="url(#card-radial)" opacity="0.2" style={{ filter: 'blur(15px)' }} />
                  <path
                    d="M50,150 Q100,50 175,100 T300,50"
                    stroke={post.category === 'TECH' ? 'var(--accent-cyan)' : 'var(--accent-purple)'}
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.4"
                  />
                  <text
                    x="20"
                    y="175"
                    fill="rgba(255,255,255,0.06)"
                    fontSize="70"
                    fontFamily="var(--font-display)"
                    fontWeight="800"
                  >
                    {post.category}
                  </text>
                  <defs>
                    <linearGradient id="card-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#080a14" />
                      <stop offset="100%" stopColor="#121020" />
                    </linearGradient>
                    <radialGradient id="card-radial" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="var(--accent-purple)" />
                      <stop offset="100%" stopColor="transparent" />
                    </radialGradient>
                  </defs>
                </svg>
              </div>

              <div className="card-content">
                <span className="category-badge">{post.category}</span>
                <h3 className="card-title" onClick={() => onRead(post.id)}>
                  {post.title}
                </h3>
                <p className="card-excerpt">{post.subtitle}</p>

                <div className="post-meta" style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid var(--border-color)' }}>
                  <span className="meta-item">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    {post.author}
                  </span>
                  <span className="meta-item">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    {post.views}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
