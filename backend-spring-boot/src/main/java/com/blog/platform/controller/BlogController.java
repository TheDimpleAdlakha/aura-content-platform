package com.blog.platform.controller;

import com.blog.platform.dto.BlogPostDTO;
import com.blog.platform.dto.DashboardStatsDTO;
import com.blog.platform.service.BlogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173") // Allow Vite React SPA requests!
public class BlogController {

    private final BlogService blogService;

    @Autowired
    public BlogController(BlogService blogService) {
        this.blogService = blogService;
    }

    @GetMapping("/posts")
    public ResponseEntity<List<BlogPostDTO>> getAllPosts() {
        return ResponseEntity.ok(blogService.getAllPosts());
    }

    @GetMapping("/posts/{id}")
    public ResponseEntity<BlogPostDTO> getPostById(@PathVariable("id") Long id) {
        return ResponseEntity.ok(blogService.getPostById(id));
    }

    @PostMapping("/posts")
    public ResponseEntity<BlogPostDTO> createPost(@Valid @RequestBody BlogPostDTO dto) {
        BlogPostDTO created = blogService.createPost(dto);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @PutMapping("/posts/{id}")
    public ResponseEntity<BlogPostDTO> updatePost(@PathVariable("id") Long id, @Valid @RequestBody BlogPostDTO dto) {
        return ResponseEntity.ok(blogService.updatePost(id, dto));
    }

    @DeleteMapping("/posts/{id}")
    public ResponseEntity<Void> deletePost(@PathVariable("id") Long id) {
        blogService.deletePost(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/posts/{id}/like")
    public ResponseEntity<Void> likePost(@PathVariable("id") Long id) {
        blogService.likePost(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/analytics")
    public ResponseEntity<DashboardStatsDTO> getDashboardStats() {
        return ResponseEntity.ok(blogService.getDashboardStats());
    }
}
