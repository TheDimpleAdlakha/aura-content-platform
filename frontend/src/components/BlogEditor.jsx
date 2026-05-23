import React, { useState } from 'react';
import { useBlog } from '../context/BlogContext';

export const BlogEditor = ({ editPostId, onSaved }) => {
  const { posts, createPost, updatePost } = useBlog();

  // If editPostId is provided, pre-populate state for editing
  const existingPost = editPostId ? posts.find((p) => p.id === editPostId) : null;

  const [title, setTitle] = useState(existingPost?.title || '');
  const [subtitle, setSubtitle] = useState(existingPost?.subtitle || '');
  const [author, setAuthor] = useState(existingPost?.author || '');
  const [category, setCategory] = useState(existingPost?.category || 'TECH');
  const [content, setContent] = useState(existingPost?.content || '');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState(existingPost?.tags || []);

  const handleAddTag = (e) => {
    e.preventDefault();
    if (!tagInput.trim() || tags.includes(tagInput.trim())) return;
    setTags([...tags, tagInput.trim()]);
    setTagInput('');
  };

  const handleRemoveTag = (indexToRemove) => {
    setTags(tags.filter((_, index) => index !== indexToRemove));
  };

  const handlePublish = async (status = 'PUBLISHED') => {
    if (!title.trim() || !content.trim() || !author.trim()) return;

    const data = {
      title,
      subtitle,
      author,
      category,
      content,
      tags,
      status
    };

    if (existingPost) {
      await updatePost(existingPost.id, data);
    } else {
      await createPost(data);
    }
    onSaved();
  };

  // Split-screen live preview parsing helper
  const renderPreview = () => {
    if (!content.trim()) return <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Markdown layout preview will appear here in real time...</p>;

    return content.split('\n').map((line, idx) => {
      if (line.startsWith('## ')) {
        return <h2 key={idx} style={{ marginTop: '20px', fontSize: '1.4rem' }}>{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={idx} style={{ marginTop: '16px', fontSize: '1.2rem' }}>{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('> ')) {
        return <blockquote key={idx} style={{ borderLeft: '3px solid var(--accent-cyan)', paddingLeft: '12px', color: 'var(--text-primary)', fontStyle: 'italic' }}>{line.replace('> ', '')}</blockquote>;
      }
      if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
        return <li key={idx} style={{ marginLeft: '16px', fontSize: '0.95rem' }}>{line.trim().substring(2)}</li>;
      }
      if (line.trim() === '') return <br key={idx} />;
      return <p key={idx} style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>{line}</p>;
    });
  };

  return (
    <div className="editor-container animate-fade-in">
      {/* Input panel Form */}
      <div className="editor-form-panel glass-panel">
        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', background: 'var(--gradient-aurora)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          {existingPost ? 'Refine Post' : 'Draft New Story'}
        </h2>

        <div className="form-group">
          <label className="form-label">Story Title</label>
          <input
            type="text"
            className="glass-input"
            placeholder="e.g. Master Clean Architecture..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Subtitle / Excerpt</label>
          <input
            type="text"
            className="glass-input"
            placeholder="Write a captivating hook..."
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
          />
        </div>

        <div className="comment-input-grid">
          <div className="form-group">
            <label className="form-label">Author Name</label>
            <input
              type="text"
              className="glass-input"
              placeholder="Elena Rostova"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Topic / Category</label>
            <select
              className="glass-input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ background: 'var(--bg-secondary)', cursor: 'pointer' }}
            >
              <option value="TECH">TECH</option>
              <option value="DESIGN">DESIGN</option>
              <option value="LIFESTYLE">LIFESTYLE</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Tags</label>
          <div className="tags-input-wrapper">
            <input
              type="text"
              className="glass-input"
              placeholder="Press Add to include tag..."
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddTag(e)}
            />
            <button className="glass-btn" type="button" onClick={handleAddTag}>Add</button>
          </div>
          
          <div className="tags-list-container">
            {tags.map((tag, index) => (
              <span key={index} className="tag-badge">
                #{tag}
                <span className="tag-badge-delete" onClick={() => handleRemoveTag(index)}>&times;</span>
              </span>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Body Content (supports Markdown)</label>
          <textarea
            className="glass-input editor-textarea"
            placeholder="Write your story using markdown syntax (# header, **bold**, > quotes, code logs)..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          ></textarea>
        </div>

        <div style={{ display: 'flex', gap: '16px', marginTop: '10px' }}>
          <button className="glass-btn" style={{ textTransform: 'capitalize' }} onClick={() => handlePublish('DRAFT')}>
            Save Draft
          </button>
          <button className="glass-btn glass-btn-primary" style={{ width: 'fit-content', marginLeft: 'auto' }} onClick={() => handlePublish('PUBLISHED')}>
            Publish Story
          </button>
        </div>
      </div>

      {/* Split live Preview Screen */}
      <div className="editor-preview-panel glass-panel">
        <span className="category-badge">{category}</span>
        
        <h1 style={{ fontSize: '2rem', fontWeight: '800', marginTop: '16px', marginBottom: '8px' }}>
          {title || <span style={{ color: 'var(--text-muted)' }}>Draft Title</span>}
        </h1>
        
        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: '1.4' }}>
          {subtitle || <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Optional descriptive subtitle hook...</span>}
        </p>

        <div className="post-meta" style={{ marginBottom: '30px', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
          <span>Written by: {author || 'Creative Team'}</span>
          <span>•</span>
          <span>Tags: {tags.length > 0 ? tags.map(t => `#${t}`).join(', ') : 'None'}</span>
        </div>

        <div className="reader-body">
          {renderPreview()}
        </div>
      </div>
    </div>
  );
};
