import React from 'react';
import { useBlog } from '../context/BlogContext';

export const AnalyticsDashboard = ({ onEditPost, onWritePost }) => {
  const { posts, deletePost, getAnalytics } = useBlog();
  const stats = getAnalytics();

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this story?')) {
      await deletePost(id);
    }
  };

  // SVG Chart Helper Math
  const maxViews = Math.max(...stats.viewsPerPost.map((p) => p.views), 100);
  const chartHeight = 180;
  const barWidth = 40;
  const barGap = 20;

  // Donut Chart Math
  const totalCatSum = stats.categoryDistribution.TECH + stats.categoryDistribution.DESIGN + stats.categoryDistribution.LIFESTYLE;
  const techPercent = totalCatSum > 0 ? (stats.categoryDistribution.TECH / totalCatSum) * 100 : 0;
  const designPercent = totalCatSum > 0 ? (stats.categoryDistribution.DESIGN / totalCatSum) * 100 : 0;
  const lifestylePercent = totalCatSum > 0 ? (stats.categoryDistribution.LIFESTYLE / totalCatSum) * 100 : 0;

  // Circle stroke arrays for SVG Donut (Radius = 50, Circumference = 314.16)
  const circ = 314.16;
  const techStroke = (techPercent / 100) * circ;
  const designStroke = (designPercent / 100) * circ;
  const lifestyleStroke = (lifestylePercent / 100) * circ;

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800', background: 'var(--gradient-aurora)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Creator Studio
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage your channel metrics and published literature.</p>
        </div>
        
        <button className="glass-btn glass-btn-primary" onClick={onWritePost}>
          New Post
        </button>
      </div>

      {/* Grid of Stat Cards */}
      <div className="dashboard-grid">
        <div className="stat-card glass-panel">
          <span className="stat-label">Total views</span>
          <span className="stat-value">{stats.totalViews}</span>
          <span className="stat-growth">⚡ High Traffic</span>
        </div>
        <div className="stat-card glass-panel">
          <span className="stat-label">Likes</span>
          <span className="stat-value">{stats.totalLikes}</span>
          <span className="stat-growth">❤️ 92% Engagement</span>
        </div>
        <div className="stat-card glass-panel">
          <span className="stat-label">Discussions</span>
          <span className="stat-value">{stats.totalComments}</span>
          <span className="stat-growth">💬 Active Threads</span>
        </div>
        <div className="stat-card glass-panel">
          <span className="stat-label">Created Stories</span>
          <span className="stat-value">{stats.postCount}</span>
          <span className="stat-growth">📝 Drafts & Published</span>
        </div>
      </div>

      {/* Charts Panels */}
      <div className="charts-row">
        {/* Bar Chart: Views Per Post */}
        <div className="chart-card glass-panel">
          <h4 style={{ fontSize: '1.05rem', fontWeight: '700', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
            Traffic Distribution
          </h4>

          <div className="svg-chart-container">
            {stats.viewsPerPost.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Write articles to populate traffic tracking maps.</p>
            ) : (
              <svg width="100%" height="220" style={{ overflow: 'visible' }}>
                <defs>
                  <linearGradient id="bar-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="var(--accent-cyan)" />
                    <stop offset="100%" stopColor="var(--accent-indigo)" />
                  </linearGradient>
                </defs>

                {/* Base gridlines */}
                <line x1="0" y1={chartHeight} x2="100%" y2={chartHeight} stroke="var(--border-color)" strokeWidth="1" />
                <line x1="0" y1={chartHeight / 2} x2="100%" y2={chartHeight / 2} stroke="var(--border-color)" strokeWidth="1" strokeDasharray="4 4" />

                {stats.viewsPerPost.map((p, idx) => {
                  const barValHeight = (p.views / maxViews) * chartHeight;
                  const xPos = idx * (barWidth + barGap) + 20;
                  const yPos = chartHeight - barValHeight;

                  return (
                    <g key={idx}>
                      <rect
                        x={xPos}
                        y={yPos}
                        width={barWidth}
                        height={barValHeight}
                        rx="4"
                        fill="url(#bar-grad)"
                        style={{ transition: 'all 0.5s' }}
                      />
                      
                      <text
                        x={xPos + barWidth / 2}
                        y={chartHeight + 20}
                        fill="var(--text-muted)"
                        fontSize="10"
                        textAnchor="middle"
                      >
                        {p.title}
                      </text>

                      <text
                        x={xPos + barWidth / 2}
                        y={yPos - 8}
                        fill="var(--accent-cyan)"
                        fontSize="11"
                        fontWeight="bold"
                        textAnchor="middle"
                      >
                        {p.views}
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}
          </div>
        </div>

        {/* Donut Chart: Category Distribution */}
        <div className="chart-card glass-panel">
          <h4 style={{ fontSize: '1.05rem', fontWeight: '700', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
            Category Niche Map
          </h4>

          <div className="svg-chart-container">
            {totalCatSum === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>No topics registered yet.</p>
            ) : (
              <svg width="180" height="180" viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)', overflow: 'visible' }}>
                {/* Tech segment */}
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="transparent"
                  stroke="var(--accent-cyan)"
                  strokeWidth="12"
                  strokeDasharray={`${techStroke} ${circ}`}
                  strokeDashoffset="0"
                />
                
                {/* Design segment */}
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="transparent"
                  stroke="var(--accent-purple)"
                  strokeWidth="12"
                  strokeDasharray={`${designStroke} ${circ}`}
                  strokeDashoffset={-techStroke}
                />

                {/* Lifestyle segment */}
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="transparent"
                  stroke="var(--accent-indigo)"
                  strokeWidth="12"
                  strokeDasharray={`${lifestyleStroke} ${circ}`}
                  strokeDashoffset={-(techStroke + designStroke)}
                />

                {/* Inner cutout for donut */}
                <circle cx="60" cy="60" r="42" fill="var(--bg-secondary)" />
              </svg>
            )}
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: 'var(--accent-cyan)' }}></div>
              <span>Tech ({stats.categoryDistribution.TECH})</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: 'var(--accent-purple)' }}></div>
              <span>Design ({stats.categoryDistribution.DESIGN})</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: 'var(--accent-indigo)' }}></div>
              <span>Lifestyle ({stats.categoryDistribution.LIFESTYLE})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Database Posts Management Table */}
      <div className="post-table-container">
        <table className="post-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Views</th>
              <th>Likes</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td style={{ fontWeight: '500' }}>{post.title}</td>
                <td>
                  <span className="category-badge" style={{ fontSize: '0.65rem', padding: '3px 8px' }}>{post.category}</span>
                </td>
                <td>
                  <span className={`post-status-badge status-${post.status.toLowerCase()}`}>
                    {post.status}
                  </span>
                </td>
                <td>{post.views}</td>
                <td>{post.likes}</td>
                <td style={{ textAlign: 'right' }}>
                  <div style={{ display: 'inline-flex', gap: '10px' }}>
                    <button className="glass-btn" style={{ padding: '6px 12px', fontSize: '0.75rem', textTransform: 'capitalize' }} onClick={() => onEditPost(post.id)}>
                      Edit
                    </button>
                    <button className="glass-btn glass-btn-danger" style={{ padding: '6px 12px', fontSize: '0.75rem', textTransform: 'capitalize' }} onClick={(e) => handleDelete(e, post.id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
