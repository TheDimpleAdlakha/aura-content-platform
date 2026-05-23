import React, { createContext, useState, useEffect, useContext } from 'react';
import { CONFIG } from '../config';

const BlogContext = createContext();

const INITIAL_POSTS = [
  {
    id: 'java-spring-boot-architecture',
    title: 'Architecting Enterprise APIs with Spring Boot',
    subtitle: 'Learn clean code principles, JPA relationships, database caching, and custom exception handler mapping in Java.',
    content: `Building large-scale, production-ready enterprise APIs requires more than just launching a simple Spring Boot app and wiring up controllers. It requires a dedicated commitment to Clean Architecture, decoupling models, and optimizing database performance.

In this deep dive, we explore how to build a highly scalable Content Platform REST API using **Java 17, Spring Boot 3, and Spring Data JPA**.

## 1. Domain Modeling and JPA Relationships

A clean database model is the cornerstone of any system. Let's look at how to define a one-to-many relationship between a \`BlogPost\` and its \`Comment\`s using Hibernate/JPA:

\`\`\`java
@Entity
@Table(name = "blog_posts")
public class BlogPost {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String title;

    @OneToMany(mappedBy = "blogPost", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Comment> comments = new ArrayList<>();
}
\`\`\`

Using \`mappedBy\` indicates that the \`Comment\` entity owns the relationship, which avoids unnecessary junction tables and optimizes join executions.

## 2. Decoupling with DTOs

Never expose database entity models directly to the HTTP layer. Exposing entities couples your database schema to your API contract, which leads to breaking clients whenever you refactor schemas. Instead, map models using DTOs:

* **BlogPostDTO**: Exposes formatted timestamps, comment counts, and statistics.
* **BlogPostCreateRequest**: Validates request parameters (e.g. \`@NotBlank\`, \`@Size\`).

## 3. Global Exception Handling

Instead of allowing raw StackTraces to bubble up, write a \`@RestControllerAdvice\` mapping standard exceptions to structured JSON payloads. This provides a consistent client-side experience for React SPAs:

\`\`\`java
@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(ResourceNotFoundException ex) {
        ErrorResponse err = new ErrorResponse("NOT_FOUND", ex.getMessage(), LocalDateTime.now());
        return new ResponseEntity<>(err, HttpStatus.NOT_FOUND);
    }
}
\`\`\`

This standardizes HTTP error formatting, making it effortless to render sleek toast alerts in the frontend!`,
    author: 'Elena Rostova',
    category: 'TECH',
    tags: ['Java', 'Spring Boot', 'Backend', 'JPA'],
    views: 1240,
    likes: 86,
    publishDate: '2026-05-18T14:32:00Z',
    comments: [
      {
        id: 'c1',
        author: 'Marcus Aurelius',
        content: 'This is exactly how we organize our enterprise monoliths. Decoupling the JPA entities from REST DTOs has saved us hundreds of testing hours.',
        upvotes: 24,
        publishDate: '2026-05-18T16:00:00Z'
      },
      {
        id: 'c2',
        author: 'Sarah Chen',
        content: 'Could you cover Redis Caching in the next post? Keep up the excellent work!',
        upvotes: 12,
        publishDate: '2026-05-19T09:15:00Z'
      }
    ],
    status: 'PUBLISHED'
  },
  {
    id: 'modern-spa-design-trends',
    title: 'The Art of Glassmorphism and Micro-Animations',
    subtitle: 'Discover how backdrop blurs, HSL color harmony, and CSS transition tokens elevate web platforms from standard MVPs to premium experiences.',
    content: `Visual style is the first impression a web application makes. If an app looks flat and uninspired, users immediately drop off. Today, premium web development demands a synthesis of clean layouts, tactical backdrop blurs (Glassmorphism), and elegant, hardware-accelerated animations.

Let's unpack the core ingredients of this aesthetic system.

## 1. Tailored HSL Colors over Hex Codes

Hex values are rigid and hard to manipulate. Standard RGB values are verbose. By leveraging CSS Variables with HSL (Hue, Saturation, Lightness), we can create fluid, cohesive systems:

\`\`\`css
:root {
  --accent-cyan: hsl(187, 92%, 45%);
  --accent-cyan-glow: hsla(187, 92%, 45%, 0.15);
}
\`\`\`

This allows us to dynamically shift backgrounds, configure borders, and overlay glows while preserving the underlying color hue.

## 2. Crafting Premium Glassmorphic Cards

To build true glassmorphism, three elements must align perfectly:
1. A multi-layered blurred background (\`backdrop-filter\`).
2. A semi-transparent borders acting as a light prism.
3. High-saturation backdrop glows positioned behind the elements.

Here is the exact layout formula:

\`\`\`css
.glass-panel {
  background: rgba(10, 15, 30, 0.6);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
}
\`\`\`

When overlayed on organic, vibrant radial gradients, the result is deep, premium, and futuristic.

## 3. Micro-Animations for Immediate Tactile Feedback

Animations should not be intrusive. Instead, rely on micro-animations to reward click events:
* **Hover Scaling**: Elevate cards by \`-2px\` or \`-4px\` vertically.
* **Pulsating Glows**: Create breathing glows using custom CSS keyframes.
* **Loading Skeletons**: Keep the screen alive with smooth opacity pulses during async requests.`,
    author: 'Julian Thorne',
    category: 'DESIGN',
    tags: ['CSS', 'UX/UI', 'Aesthetics', 'React'],
    views: 942,
    likes: 114,
    publishDate: '2026-05-20T10:11:00Z',
    comments: [
      {
        id: 'c3',
        author: 'Kenji Sato',
        content: 'This blog platform itself is a masterpiece of this style. The blurs are gorgeous.',
        upvotes: 18,
        publishDate: '2026-05-20T12:30:00Z'
      }
    ],
    status: 'PUBLISHED'
  },
  {
    id: 'creative-writing-flow',
    title: 'Defragmenting Your Creative Engine',
    subtitle: 'Practical exercises to bypass writing blocks, build scalable workflows, and consistently produce engaging, readable copy.',
    content: `Every writer eventually hits a brick wall. That white empty canvas stares back at you, and the cursor blinks mockingly. But writing is not an ephemeral stroke of mystic inspiration; it is a systematic habit.

Here is how you can systematically construct an ideas filter, organize your writing process, and publish high-quality content on a regular schedule.

## 1. The Capture-Refine-Publish Pipeline

Never start writing directly from scratch on the day of publication. Establish a three-tier system:
1. **Inbox (Capture)**: Jot down stray thoughts, snippets, links, and titles. Don't edit; just log.
2. **Drafting (Refine)**: Expand outlines, write without checking spelling, and structure the typography headings.
3. **Editing (Publish)**: Read aloud, clean up redundant adjectives, and verify that code/quotes are correctly formated.

## 2. Formatting for Readability

Modern readers scan rather than digest every word. Help them navigate by using:
- **Bold Leads**: Start paragraphs with strong, declarative sentences.
- **Bulleted Breakouts**: Condense lists into bullet points to save scanning visual space.
- **Blockquote Summaries**: Extract high-level insights into stylized callout boxes.

By structuring content with clear visual landmarks, your audience will retain more information and stay engaged longer.`,
    author: 'Clara Hayes',
    category: 'LIFESTYLE',
    tags: ['Writing', 'Productivity', 'Creativity'],
    views: 450,
    likes: 54,
    publishDate: '2026-05-22T08:15:00Z',
    comments: [],
    status: 'PUBLISHED'
  }
];

export const BlogProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState('dark');
  const [activeTab, setActiveTab] = useState('ALL');
  const [currentPost, setCurrentPost] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Toast Helper
  const showToast = (message, type = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Toggle Theme
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // Load Initial Data
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark'); // Default theme
    
    if (CONFIG.USE_MOCK_API) {
      // Mock API Loader from LocalStorage
      const saved = localStorage.getItem('aura_posts');
      if (saved) {
        setPosts(JSON.parse(saved));
      } else {
        localStorage.setItem('aura_posts', JSON.stringify(INITIAL_POSTS));
        setPosts(INITIAL_POSTS);
      }
      setTimeout(() => setLoading(false), 600); // Simulate network load
    } else {
      // Fetch from Java Spring Boot Backend API
      fetchPosts();
    }
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${CONFIG.API_BASE_URL}/posts`);
      if (!response.ok) throw new Error('Failed to load posts from backend API');
      const data = await response.ok ? await response.json() : [];
      setPosts(data);
      showToast('Loaded active posts from Spring Boot Backend!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Java Backend unavailable. Falling back to local storage mock.', 'error');
      // Fallback to LocalStorage
      const saved = localStorage.getItem('aura_posts') || JSON.stringify(INITIAL_POSTS);
      setPosts(JSON.parse(saved));
    } finally {
      setLoading(false);
    }
  };

  // Create Post
  const createPost = async (postData) => {
    setLoading(true);
    const newPost = {
      ...postData,
      id: postData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      views: 0,
      likes: 0,
      publishDate: new Date().toISOString(),
      comments: []
    };

    if (CONFIG.USE_MOCK_API) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const updated = [newPost, ...posts];
          setPosts(updated);
          localStorage.setItem('aura_posts', JSON.stringify(updated));
          setLoading(false);
          showToast('Blog post created successfully!');
          resolve(newPost);
        }, 500);
      });
    } else {
      try {
        const response = await fetch(`${CONFIG.API_BASE_URL}/posts`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newPost)
        });
        if (!response.ok) throw new Error('Failed to publish on Spring Boot API');
        const data = await response.json();
        setPosts([data, ...posts]);
        showToast('Blog post published on Spring Boot server!');
        setLoading(false);
        return data;
      } catch (err) {
        console.error(err);
        showToast('Spring Boot submission failed. Saved to local mock database.', 'error');
        // Save to Mock anyway as fallback
        const updated = [newPost, ...posts];
        setPosts(updated);
        localStorage.setItem('aura_posts', JSON.stringify(updated));
        setLoading(false);
        return newPost;
      }
    }
  };

  // Update Post
  const updatePost = async (id, updatedFields) => {
    setLoading(true);
    if (CONFIG.USE_MOCK_API) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const updated = posts.map((p) => (p.id === id ? { ...p, ...updatedFields } : p));
          setPosts(updated);
          localStorage.setItem('aura_posts', JSON.stringify(updated));
          setLoading(false);
          showToast('Blog post updated!');
          resolve(true);
        }, 500);
      });
    } else {
      try {
        const response = await fetch(`${CONFIG.API_BASE_URL}/posts/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatedFields)
        });
        if (!response.ok) throw new Error('Failed to update on Java API');
        const data = await response.json();
        setPosts(posts.map((p) => (p.id === id ? data : p)));
        showToast('Blog updated on Spring Boot server!');
        setLoading(false);
        return true;
      } catch (err) {
        console.error(err);
        showToast('Spring Boot update failed. Saved locally.', 'error');
        const updated = posts.map((p) => (p.id === id ? { ...p, ...updatedFields } : p));
        setPosts(updated);
        localStorage.setItem('aura_posts', JSON.stringify(updated));
        setLoading(false);
        return true;
      }
    }
  };

  // Delete Post
  const deletePost = async (id) => {
    setLoading(true);
    if (CONFIG.USE_MOCK_API) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const updated = posts.filter((p) => p.id !== id);
          setPosts(updated);
          localStorage.setItem('aura_posts', JSON.stringify(updated));
          setLoading(false);
          showToast('Post deleted.', 'error');
          resolve(true);
        }, 400);
      });
    } else {
      try {
        const response = await fetch(`${CONFIG.API_BASE_URL}/posts/${id}`, { method: 'DELETE' });
        if (!response.ok) throw new Error('Delete failed on Java Server');
        setPosts(posts.filter((p) => p.id !== id));
        showToast('Blog removed from Spring Boot Server.', 'error');
        setLoading(false);
        return true;
      } catch (err) {
        console.error(err);
        showToast('Spring Boot delete failed. Removed locally.', 'error');
        const updated = posts.filter((p) => p.id !== id);
        setPosts(updated);
        localStorage.setItem('aura_posts', JSON.stringify(updated));
        setLoading(false);
        return true;
      }
    }
  };

  // Fetch Single Post Detail (Handles incrementing view count)
  const getPostById = async (id) => {
    if (CONFIG.USE_MOCK_API) {
      const saved = posts.find((p) => p.id === id);
      if (saved) {
        // Increment view count inside mock
        const updated = posts.map((p) => (p.id === id ? { ...p, views: p.views + 1 } : p));
        setPosts(updated);
        localStorage.setItem('aura_posts', JSON.stringify(updated));
        return { ...saved, views: saved.views + 1 };
      }
      return null;
    } else {
      try {
        const response = await fetch(`${CONFIG.API_BASE_URL}/posts/${id}`);
        if (!response.ok) throw new Error('API failed to load single blog');
        const data = await response.json();
        return data;
      } catch (err) {
        console.error(err);
        const saved = posts.find((p) => p.id === id);
        return saved || null;
      }
    }
  };

  // Add Comment
  const addComment = async (postId, commentData) => {
    const newComment = {
      id: Math.random().toString(36).substring(2, 9),
      author: commentData.author,
      content: commentData.content,
      upvotes: 0,
      publishDate: new Date().toISOString()
    };

    if (CONFIG.USE_MOCK_API) {
      const updated = posts.map((p) => {
        if (p.id === postId) {
          return { ...p, comments: [...p.comments, newComment] };
        }
        return p;
      });
      setPosts(updated);
      localStorage.setItem('aura_posts', JSON.stringify(updated));
      showToast('Comment submitted!');
      return newComment;
    } else {
      try {
        const response = await fetch(`${CONFIG.API_BASE_URL}/posts/${postId}/comments`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newComment)
        });
        if (!response.ok) throw new Error('Failed to post comment to Spring Boot API');
        const data = await response.json();
        setPosts(posts.map((p) => {
          if (p.id === postId) {
            return { ...p, comments: [...p.comments, data] };
          }
          return p;
        }));
        showToast('Comment saved on Spring Boot server!');
        return data;
      } catch (err) {
        console.error(err);
        showToast('Post failed to Java server. Appended comment locally.', 'error');
        const updated = posts.map((p) => {
          if (p.id === postId) {
            return { ...p, comments: [...p.comments, newComment] };
          }
          return p;
        });
        setPosts(updated);
        localStorage.setItem('aura_posts', JSON.stringify(updated));
        return newComment;
      }
    }
  };

  // Like Post
  const likePost = async (id) => {
    const updated = posts.map((p) => {
      if (p.id === id) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    });
    setPosts(updated);
    if (CONFIG.USE_MOCK_API) {
      localStorage.setItem('aura_posts', JSON.stringify(updated));
    } else {
      // Background request to Spring Boot server if running
      fetch(`${CONFIG.API_BASE_URL}/posts/${id}/like`, { method: 'POST' }).catch(() => {});
    }
    showToast('Liked post! +1 Engagement');
  };

  // Get Analytics Dashboard Data
  const getAnalytics = () => {
    const totalViews = posts.reduce((sum, p) => sum + p.views, 0);
    const totalLikes = posts.reduce((sum, p) => sum + p.likes, 0);
    const totalComments = posts.reduce((sum, p) => sum + (p.comments?.length || 0), 0);
    const postCount = posts.length;

    // View counts per post to render custom SVG charts
    const viewsPerPost = posts.map(p => ({ title: p.title.substring(0, 15) + '...', views: p.views }));
    
    // Category distribution calculations
    const categories = { TECH: 0, DESIGN: 0, LIFESTYLE: 0 };
    posts.forEach(p => {
      if (categories[p.category] !== undefined) {
        categories[p.category]++;
      }
    });

    return {
      totalViews,
      totalLikes,
      totalComments,
      postCount,
      viewsPerPost,
      categoryDistribution: categories
    };
  };

  return (
    <BlogContext.Provider
      value={{
        posts,
        loading,
        theme,
        toggleTheme,
        activeTab,
        setActiveTab,
        currentPost,
        setCurrentPost,
        toasts,
        showToast,
        createPost,
        updatePost,
        deletePost,
        getPostById,
        addComment,
        likePost,
        getAnalytics
      }}
    >
      {children}
    </BlogContext.Provider>
  );
};

export const useBlog = () => useContext(BlogContext);
