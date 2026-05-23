import React, { useState } from 'react';
import { BlogProvider, useBlog } from './context/BlogContext';
import { Navigation } from './components/Navigation';
import { FeaturedPost } from './components/FeaturedPost';
import { BlogGrid } from './components/BlogGrid';
import { BlogReader } from './components/BlogReader';
import { BlogEditor } from './components/BlogEditor';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { ToastContainer } from './components/Toast';

// Core Stylesheets
import './styles/variables.css';
import './styles/global.css';
import './styles/glassmorphism.css';
import './styles/components.css';

const AppContent = () => {
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'reader' | 'create' | 'edit' | 'dashboard'
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [editPostId, setEditPostId] = useState(null);
  const { posts, loading } = useBlog();

  const handleReadPost = (id) => {
    setSelectedPostId(id);
    setCurrentView('reader');
  };

  const handleEditPost = (id) => {
    setEditPostId(id);
    setCurrentView('edit');
  };

  const handleSaved = () => {
    setCurrentView('dashboard');
    setEditPostId(null);
  };

  // Find Featured Post (most viewed published post)
  const publishedPosts = posts.filter(p => p.status === 'PUBLISHED');
  const featuredPost = publishedPosts.length > 0 
    ? [...publishedPosts].sort((a, b) => b.views - a.views)[0] 
    : null;

  return (
    <div className="app-container">
      {/* Dynamic Floating Navigation */}
      <Navigation currentView={currentView} setCurrentView={(view) => {
        setCurrentView(view);
        setEditPostId(null);
      }} />

      {/* Main Page Content */}
      <main className="content-wrapper">
        {loading && currentView === 'home' && (
          <div className="glass-panel" style={{ padding: '80px', textAlign: 'center' }}>
            <div className="animate-float" style={{ fontSize: '2rem', color: 'var(--accent-cyan)' }}>✨</div>
            <p style={{ marginTop: '20px', color: 'var(--text-secondary)' }}>Assembling creative articles...</p>
          </div>
        )}

        {!loading && currentView === 'home' && (
          <>
            {/* Grand Hero Section */}
            {featuredPost && (
              <FeaturedPost post={featuredPost} onRead={handleReadPost} />
            )}
            
            {/* Filterable Story Catalog */}
            <BlogGrid onRead={handleReadPost} />
          </>
        )}

        {currentView === 'reader' && selectedPostId && (
          <BlogReader postId={selectedPostId} onBack={() => setCurrentView('home')} />
        )}

        {currentView === 'create' && (
          <BlogEditor onSaved={handleSaved} />
        )}

        {currentView === 'edit' && editPostId && (
          <BlogEditor editPostId={editPostId} onSaved={handleSaved} />
        )}

        {currentView === 'dashboard' && (
          <AnalyticsDashboard 
            onEditPost={handleEditPost} 
            onWritePost={() => setCurrentView('create')} 
          />
        )}
      </main>

      {/* Floating Notifications System */}
      <ToastContainer />
    </div>
  );
};

function App() {
  return (
    <BlogProvider>
      <AppContent />
    </BlogProvider>
  );
}

export default App;
