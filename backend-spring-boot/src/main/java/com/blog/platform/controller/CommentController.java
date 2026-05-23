package com.blog.platform.controller;

import com.blog.platform.dto.CommentDTO;
import com.blog.platform.service.CommentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class CommentController {

    private final CommentService commentService;

    @Autowired
    public CommentController(CommentService commentService) {
        this.commentService = commentService;
    }

    @GetMapping("/posts/{postId}/comments")
    public ResponseEntity<List<CommentDTO>> getCommentsByPostId(@PathVariable("postId") Long postId) {
        return ResponseEntity.ok(commentService.getCommentsByPostId(postId));
    }

    @PostMapping("/posts/{postId}/comments")
    public ResponseEntity<CommentDTO> addComment(@PathVariable("postId") Long postId, @Valid @RequestBody CommentDTO dto) {
        CommentDTO created = commentService.addComment(postId, dto);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @PostMapping("/comments/{commentId}/upvote")
    public ResponseEntity<Void> upvoteComment(@PathVariable("commentId") Long commentId) {
        commentService.upvoteComment(commentId);
        return ResponseEntity.ok().build();
    }
}
