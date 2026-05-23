import React, { useState } from 'react';
import { useBlog } from '../context/BlogContext';

export const CommentSection = ({ postId, comments = [] }) => {
  const { addComment } = useBlog();
  const [authorName, setAuthorName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [localComments, setLocalComments] = useState(comments);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!authorName.trim() || !commentText.trim()) return;

    const data = {
      author: authorName,
      content: commentText
    };

    const newComment = await addComment(postId, data);
    setLocalComments((prev) => [...prev, newComment]);
    setCommentText('');
  };

  const handleUpvote = (commentId) => {
    setLocalComments((prev) =>
      prev.map((c) => (c.id === commentId ? { ...c, upvotes: c.upvotes + 1 } : c))
    );
  };

  // Helper to extract first initials for standard premium letters inside commenter avatars
  const getInitials = (name) => {
    if (!name) return 'A';
    const parts = name.split(' ');
    if (parts.length > 1) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <div className="comments-container animate-fade-in">
      <h3 style={{ fontSize: '1.4rem', fontWeight: '700' }}>
        Discussions ({localComments.length})
      </h3>

      {/* New Comment submission Form */}
      <form onSubmit={handleSubmit} className="comment-form glass-panel">
        <h4 style={{ fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-secondary)' }}>
          Join the conversation
        </h4>

        <div className="comment-input-grid">
          <div className="form-group">
            <label className="form-label">Your Name</label>
            <input
              type="text"
              className="glass-input"
              placeholder="e.g. John Doe"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              required
            />
          </div>
          <div className="form-group" style={{ opacity: 0.5, pointerEvents: 'none' }}>
            <label className="form-label">Email Address (Optional)</label>
            <input
              type="email"
              className="glass-input"
              placeholder="avatar generator placeholder"
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Comments</label>
          <textarea
            rows="4"
            className="glass-input"
            placeholder="Type your response here..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            required
            style={{ resize: 'vertical' }}
          ></textarea>
        </div>

        <button type="submit" className="glass-btn glass-btn-primary" style={{ width: 'fit-content', marginLeft: 'auto' }}>
          Post Comment
        </button>
      </form>

      {/* Comments List */}
      <div className="comments-list">
        {localComments.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', textAlign: 'center', padding: '20px' }}>
            No comments yet. Start the discussion!
          </p>
        ) : (
          localComments.map((comment) => (
            <div key={comment.id} className="comment-item glass-panel animate-fade-in">
              <div className="comment-avatar">
                {getInitials(comment.author)}
              </div>

              <div className="comment-details">
                <div className="comment-author-meta">
                  <span className="comment-author-name">{comment.author}</span>
                  <span className="comment-time">
                    {new Date(comment.publishDate).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>

                <p className="comment-content">{comment.content}</p>

                <div className="comment-actions">
                  <button
                    className="comment-action-btn"
                    onClick={() => handleUpvote(comment.id)}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="18 15 12 9 6 15"></polyline>
                    </svg>
                    Helpful ({comment.upvotes})
                  </button>
                  <span style={{ color: 'var(--border-color)' }}>|</span>
                  <button className="comment-action-btn" style={{ opacity: 0.7 }}>
                    Reply
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
