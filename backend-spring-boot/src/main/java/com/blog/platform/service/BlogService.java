package com.blog.platform.service;

import com.blog.platform.dto.BlogPostDTO;
import com.blog.platform.dto.CommentDTO;
import com.blog.platform.dto.DashboardStatsDTO;
import com.blog.platform.exception.ResourceNotFoundException;
import com.blog.platform.model.BlogPost;
import com.blog.platform.model.Category;
import com.blog.platform.model.Comment;
import com.blog.platform.repository.BlogPostRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jakarta.annotation.PostConstruct;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional
public class BlogService {

    private final BlogPostRepository blogPostRepository;

    @Autowired
    public BlogService(BlogPostRepository blogPostRepository) {
        this.blogPostRepository = blogPostRepository;
    }

    // Startup Seeder to populate the in-memory H2 database with premium seed stories!
    @PostConstruct
    public void seedDatabase() {
        if (blogPostRepository.count() == 0) {
            BlogPost post1 = BlogPost.builder()
                    .title("Architecting Enterprise APIs with Spring Boot")
                    .subtitle("Learn clean code principles, JPA relationships, database caching, and custom exception handler mapping in Java.")
                    .content("Building large-scale, production-ready enterprise APIs requires more than just launching a simple Spring Boot app and wiring up controllers. It requires a dedicated commitment to Clean Architecture, decoupling models, and optimizing database performance.\n\nIn this deep dive, we explore how to build a highly scalable Content Platform REST API using **Java 17, Spring Boot 3, and Spring Data JPA**.\n\n## 1. Domain Modeling and JPA Relationships\n\nA clean database model is the cornerstone of any system. Let's look at how to define a one-to-many relationship between a `BlogPost` and its `Comment`s using Hibernate/JPA:\n\n```java\n@Entity\n@Table(name = \"blog_posts\")\npublic class BlogPost {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n\n    @Column(nullable = false, length = 150)\n    private String title;\n\n    @OneToMany(mappedBy = \"blogPost\", cascade = CascadeType.ALL, orphanRemoval = true)\n    private List<Comment> comments = new ArrayList<>();\n}\n```\n\nUsing `mappedBy` indicates that the `Comment` entity owns the relationship, which avoids unnecessary junction tables and optimizes join executions.")
                    .author("Elena Rostova")
                    .category(Category.TECH)
                    .tags(Arrays.asList("Java", "Spring Boot", "Backend", "JPA"))
                    .views(1240)
                    .likes(86)
                    .status("PUBLISHED")
                    .publishDate(LocalDateTime.now().minusDays(5))
                    .build();

            Comment c1 = Comment.builder()
                    .author("Marcus Aurelius")
                    .content("This is exactly how we organize our enterprise monoliths. Decoupling the JPA entities from REST DTOs has saved us hundreds of testing hours.")
                    .upvotes(24)
                    .publishDate(LocalDateTime.now().minusDays(5).plusHours(2))
                    .blogPost(post1)
                    .build();

            Comment c2 = Comment.builder()
                    .author("Sarah Chen")
                    .content("Could you cover Redis Caching in the next post? Keep up the excellent work!")
                    .upvotes(12)
                    .publishDate(LocalDateTime.now().minusDays(4))
                    .blogPost(post1)
                    .build();

            post1.getComments().add(c1);
            post1.getComments().add(c2);

            BlogPost post2 = BlogPost.builder()
                    .title("The Art of Glassmorphism and Micro-Animations")
                    .subtitle("Discover how backdrop blurs, HSL color harmony, and CSS transition tokens elevate web platforms from standard MVPs to premium experiences.")
                    .content("Visual style is the first impression a web application makes. If an app looks flat and uninspired, users immediately drop off. Today, premium web development demands a synthesis of clean layouts, tactical backdrop blurs (Glassmorphism), and elegant, hardware-accelerated animations.\n\nLet's unpack the core ingredients of this aesthetic system.\n\n## 1. Description and CSS Custom Properties\n\nHSL colors allow dynamic alterations easily.\n\n```css\n:root {\n  --accent-cyan: hsl(187, 92%, 45%);\n  --accent-cyan-glow: hsla(187, 92%, 45%, 0.15);\n}\n```")
                    .author("Julian Thorne")
                    .category(Category.DESIGN)
                    .tags(Arrays.asList("CSS", "UX/UI", "Aesthetics", "React"))
                    .views(942)
                    .likes(114)
                    .status("PUBLISHED")
                    .publishDate(LocalDateTime.now().minusDays(3))
                    .build();

            Comment c3 = Comment.builder()
                    .author("Kenji Sato")
                    .content("This blog platform itself is a masterpiece of this style. The blurs are gorgeous.")
                    .upvotes(18)
                    .publishDate(LocalDateTime.now().minusDays(3).plusHours(1))
                    .blogPost(post2)
                    .build();

            post2.getComments().add(c3);

            BlogPost post3 = BlogPost.builder()
                    .title("Defragmenting Your Creative Engine")
                    .subtitle("Practical exercises to bypass writing blocks, build scalable workflows, and consistently produce engaging, readable copy.")
                    .content("Every creative writer eventually hits a brick wall. That white empty canvas stares back at you, and the cursor blinks mockingly. But writing is not an ephemeral stroke of mystic inspiration; it is a systematic habit.")
                    .author("Clara Hayes")
                    .category(Category.LIFESTYLE)
                    .tags(Arrays.asList("Writing", "Productivity", "Creativity"))
                    .views(450)
                    .likes(54)
                    .status("PUBLISHED")
                    .publishDate(LocalDateTime.now().minusDays(1))
                    .build();

            blogPostRepository.save(post1);
            blogPostRepository.save(post2);
            blogPostRepository.save(post3);
        }
    }

    public List<BlogPostDTO> getAllPosts() {
        return blogPostRepository.findByStatusOrderByPublishDateDesc("PUBLISHED").stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public BlogPostDTO getPostById(Long id) {
        BlogPost post = blogPostRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Story with ID " + id + " was not found."));
        
        // Auto Increment views on reading
        post.setViews(post.getViews() + 1);
        blogPostRepository.save(post);
        
        return convertToDTO(post);
    }

    // Secondary method to lookup by String Slug ID (e.g. mapping slug paths or numeric conversion)
    public BlogPostDTO getPostBySlug(String slug) {
        Long numericId;
        try {
            numericId = Long.parseLong(slug);
        } catch (NumberFormatException e) {
            // If the slug is not a number, try matching ID elements or default to search
            List<BlogPost> all = blogPostRepository.findAll();
            BlogPost match = all.stream()
                    .filter(p -> p.getTitle().toLowerCase().replaceAll("[^a-z0-9]+", "-").equals(slug))
                    .findFirst()
                    .orElseThrow(() -> new ResourceNotFoundException("Story with slug " + slug + " was not found."));
            
            match.setViews(match.getViews() + 1);
            blogPostRepository.save(match);
            return convertToDTO(match);
        }
        return getPostById(numericId);
    }

    public BlogPostDTO createPost(BlogPostDTO dto) {
        Category cat;
        try {
            cat = Category.valueOf(dto.getCategory().toUpperCase());
        } catch (IllegalArgumentException | NullPointerException e) {
            cat = Category.TECH;
        }

        BlogPost post = BlogPost.builder()
                .title(dto.getTitle())
                .subtitle(dto.getSubtitle())
                .content(dto.getContent())
                .author(dto.getAuthor())
                .category(cat)
                .tags(dto.getTags() != null ? dto.getTags() : new ArrayList<>())
                .status(dto.getStatus() != null ? dto.getStatus().toUpperCase() : "PUBLISHED")
                .views(0)
                .likes(0)
                .build();

        BlogPost saved = blogPostRepository.save(post);
        return convertToDTO(saved);
    }

    public BlogPostDTO updatePost(Long id, BlogPostDTO dto) {
        BlogPost post = blogPostRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Story not found for update."));

        post.setTitle(dto.getTitle());
        post.setSubtitle(dto.getSubtitle());
        post.setContent(dto.getContent());
        post.setAuthor(dto.getAuthor());
        if (dto.getCategory() != null) {
            post.setCategory(Category.valueOf(dto.getCategory().toUpperCase()));
        }
        if (dto.getTags() != null) {
            post.setTags(dto.getTags());
        }
        if (dto.getStatus() != null) {
            post.setStatus(dto.getStatus().toUpperCase());
        }

        BlogPost updated = blogPostRepository.save(post);
        return convertToDTO(updated);
    }

    public void deletePost(Long id) {
        if (!blogPostRepository.existsById(id)) {
            throw new ResourceNotFoundException("Story not found for deletion.");
        }
        blogPostRepository.deleteById(id);
    }

    public void likePost(Long id) {
        BlogPost post = blogPostRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Story not found to like."));
        post.setLikes(post.getLikes() + 1);
        blogPostRepository.save(post);
    }

    // Dashboard Analytics compiler
    public DashboardStatsDTO getDashboardStats() {
        List<BlogPost> allPosts = blogPostRepository.findAll();
        
        long totalViews = allPosts.stream().mapToLong(BlogPost::getViews).sum();
        long totalLikes = allPosts.stream().mapToLong(BlogPost::getLikes).sum();
        long totalComments = allPosts.stream().mapToLong(p -> p.getComments().size()).sum();
        long postCount = allPosts.size();

        Map<String, Integer> categoryDistribution = new HashMap<>();
        categoryDistribution.put("TECH", 0);
        categoryDistribution.put("DESIGN", 0);
        categoryDistribution.put("LIFESTYLE", 0);

        for (BlogPost post : allPosts) {
            String catName = post.getCategory().name();
            categoryDistribution.put(catName, categoryDistribution.getOrDefault(catName, 0) + 1);
        }

        return DashboardStatsDTO.builder()
                .totalViews(totalViews)
                .totalLikes(totalLikes)
                .totalComments(totalComments)
                .postCount(postCount)
                .categoryDistribution(categoryDistribution)
                .build();
    }

    // DTO Converter Helper
    private BlogPostDTO convertToDTO(BlogPost post) {
        List<CommentDTO> comments = post.getComments().stream()
                .map(c -> CommentDTO.builder()
                        .id(c.getId())
                        .author(c.getAuthor())
                        .content(c.getContent())
                        .upvotes(c.getUpvotes())
                        .publishDate(c.getPublishDate())
                        .build())
                .collect(Collectors.toList());

        return BlogPostDTO.builder()
                .id(String.valueOf(post.getId())) // Using DB ID string as URL slug key
                .numericId(post.getId())
                .title(post.getTitle())
                .subtitle(post.getSubtitle())
                .content(post.getContent())
                .author(post.getAuthor())
                .category(post.getCategory().name())
                .tags(post.getTags())
                .views(post.getViews())
                .likes(post.getLikes())
                .status(post.getStatus())
                .publishDate(post.getPublishDate())
                .comments(comments)
                .build();
    }
}
