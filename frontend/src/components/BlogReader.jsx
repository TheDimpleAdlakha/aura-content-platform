import React, { useEffect, useState, useRef } from 'react';
import { useBlog } from '../context/BlogContext';
import { CommentSection } from './CommentSection';

export const BlogReader = ({ postId, onBack }) => {
  const { getPostById, likePost } = useBlog();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [headings, setHeadings] = useState([]);
  const readerRef = useRef(null);

  useEffect(() => {
    const loadPost = async () => {
      const data = await getPostById(postId);
      setPost(data);
      setLoading(false);

      if (data) {
        // Dynamically extract Markdown subheadings (H2, H3) for the Table of Contents
        const lines = data.content.split('\n');
        const extracted = lines
          .filter((line) => line.startsWith('## ') || line.startsWith('### '))
          .map((line) => {
            const isH2 = line.startsWith('## ');
            const text = line.replace(/^#{2,3}\s+/, '');
            const anchor = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            return { text, anchor, depth: isH2 ? 2 : 3 };
          });
        setHeadings(extracted);
      }
    };

    loadPost();
    window.scrollTo(0, 0);
  }, [postId]);

  // Handle Scroll Progress Bar
  useEffect(() => {
    const handleScroll = () => {
      if (!readerRef.current) return;
      const element = readerRef.current;
      const totalHeight = element.clientHeight - window.innerHeight;
      const scrolled = window.scrollY - element.offsetTop;
      
      if (totalHeight > 0 && scrolled > 0) {
        const progress = Math.min((scrolled / totalHeight) * 100, 100);
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [post]);

  // Premium Custom Markdown Parser
  const parseMarkdown = (markdown) => {
    if (!markdown) return '';
    const lines = markdown.split('\n');
    let insideCodeBlock = false;
    let codeContent = [];

    return lines.map((line, index) => {
      // Code Block Handlers
      if (line.trim().startsWith('```')) {
        if (insideCodeBlock) {
          insideCodeBlock = false;
          const content = codeContent.join('\n');
          codeContent = [];
          return (
            <pre key={`code-${index}`}>
              <code>{content}</code>
            </pre>
          );
        } else {
          insideCodeBlock = true;
          return null;
        }
      }

      if (insideCodeBlock) {
        codeContent.push(line);
        return null;
      }

      // Headers
      if (line.startsWith('## ')) {
        const text = line.replace('## ', '');
        const anchor = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        return <h2 id={anchor} key={index}>{text}</h2>;
      }
      if (line.startsWith('### ')) {
        const text = line.replace('### ', '');
        const anchor = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        return <h3 id={anchor} key={index}>{text}</h3>;
      }

      // Blockquotes
      if (line.startsWith('> ')) {
        return <blockquote key={index}>{line.replace('> ', '')}</blockquote>;
      }

      // Bullet Lists
      if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
        const text = line.trim().substring(2);
        return <li key={index} style={{ marginLeft: '24px', marginBottom: '8px' }}>{text}</li>;
      }

      // Bold text replacements (simplified parser)
      if (line.trim() === '') return <br key={index} />;

      // Fallback regular paragraph (with basic bold parser)
      const parts = line.split('**');
      if (parts.length > 1) {
        return (
          <p key={index}>
            {parts.map((part, i) => (i % 2 === 1 ? <strong key={i} style={{ color: 'var(--text-primary)' }}>{part}</strong> : part))}
          </p>
        );
      }

      return <p key={index}>{line}</p>;
    }).filter(el => el !== null);
  };

  const handleHeadingClick = (anchor) => {
    const el = document.getElementById(anchor);
    if (el) {
      const offset = 100; // offset for nav header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  if (loading) {
    return (
      <div className="glass-panel animate-fade-in" style={{ padding: '80px', textAlign: 'center' }}>
        <div className="animate-float" style={{ fontSize: '2rem', color: 'var(--accent-cyan)' }}>⏳</div>
        <p style={{ marginTop: '20px' }}>Summoning story content...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="glass-panel animate-fade-in" style={{ padding: '80px', textAlign: 'center' }}>
        <p>Uh oh! This story couldn't be loaded.</p>
        <button className="glass-btn" style={{ marginTop: '20px' }} onClick={onBack}>Return Home</button>
      </div>
    );
  }

  return (
    <div ref={readerRef} className="animate-fade-in">
      {/* Top Floating Reading Progress Indicator */}
      <div className="progress-bar-container">
        <div className="progress-bar" style={{ width: `${scrollProgress}%` }}></div>
      </div>

      <button
        className="glass-btn"
        onClick={onBack}
        style={{ marginBottom: '30px', textTransform: 'capitalize' }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
        Back to Explore
      </button>

      <div className="reader-container">
        {/* Main Content Area */}
        <article className="reader-main glass-panel">
          <div className="reader-header">
            <span className="category-badge">{post.category}</span>
            <h1 className="reader-title">{post.title}</h1>
            <p className="reader-subtitle">{post.subtitle}</p>

            <div className="post-meta">
              <span className="meta-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                {post.author}
              </span>
              <span className="meta-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                </svg>
                {new Date(post.publishDate).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
              <span className="meta-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                {post.views} Views
              </span>
            </div>
          </div>

          <div className="reader-body">
            {parseMarkdown(post.content)}
          </div>

          {/* User Comments System Integration */}
          <CommentSection postId={post.id} comments={post.comments} />
        </article>

        {/* Sidebar Navigation */}
        <aside className="reader-sidebar">
          <div className="sidebar-card glass-panel">
            <h4 className="sidebar-title">Engagement</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <button
                className="glass-btn glass-btn-primary"
                onClick={() => likePost(post.id)}
                style={{ width: '100%' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                Like Story ({post.likes})
              </button>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)', padding: '0 8px' }}>
                <span>Author</span>
                <span style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>{post.author}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)', padding: '0 8px' }}>
                <span>Read Time</span>
                <span style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>{Math.max(1, Math.round(post.content.split(' ').length / 200))} min</span>
              </div>
            </div>
          </div>

          {headings.length > 0 && (
            <div className="sidebar-card glass-panel">
              <h4 className="sidebar-title">Story Guide</h4>
              <ul className="table-of-contents">
                {headings.map((h, i) => (
                  <li
                    key={i}
                    className="toc-item"
                    style={{
                      paddingLeft: `${(h.depth - 2) * 16}px`,
                      borderLeft: h.depth === 2 ? '1px solid var(--border-color)' : 'none',
                      color: h.depth === 2 ? 'var(--text-primary)' : 'var(--text-secondary)'
                    }}
                    onClick={() => handleHeadingClick(h.anchor)}
                  >
                    {h.text}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
