package com.blog.platform.service;

import com.blog.platform.dto.CommentDTO;
import com.blog.platform.exception.ResourceNotFoundException;
import com.blog.platform.model.BlogPost;
import com.blog.platform.model.Comment;
import com.blog.platform.repository.BlogPostRepository;
import com.blog.platform.repository.CommentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class CommentService {

    private final CommentRepository commentRepository;
    private final BlogPostRepository blogPostRepository;

    @Autowired
    public CommentService(CommentRepository commentRepository, BlogPostRepository blogPostRepository) {
        this.commentRepository = commentRepository;
        this.blogPostRepository = blogPostRepository;
    }

    public List<CommentDTO> getCommentsByPostId(Long postId) {
        if (!blogPostRepository.existsById(postId)) {
            throw new ResourceNotFoundException("Cannot find comments for non-existent post: " + postId);
        }
        return commentRepository.findByBlogPostIdOrderByPublishDateDesc(postId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public CommentDTO addComment(Long postId, CommentDTO dto) {
        BlogPost post = blogPostRepository.findById(postId)
                .orElseThrow(() -> new ResourceNotFoundException("Cannot comment on non-existent post: " + postId));

        Comment comment = Comment.builder()
                .author(dto.getAuthor())
                .content(dto.getContent())
                .upvotes(0)
                .blogPost(post)
                .build();

        Comment saved = commentRepository.save(comment);
        return convertToDTO(saved);
    }

    public void upvoteComment(Long commentId) {
        Comment comment = commentRepository.findById(commentId)
                .orElseThrow(() -> new ResourceNotFoundException("Comment with ID " + commentId + " does not exist to upvote."));
        comment.setUpvotes(comment.getUpvotes() + 1);
        commentRepository.save(comment);
    }

    private CommentDTO convertToDTO(Comment comment) {
        return CommentDTO.builder()
                .id(comment.getId())
                .author(comment.getAuthor())
                .content(comment.getContent())
                .upvotes(comment.getUpvotes())
                .publishDate(comment.getPublishDate())
                .build();
    }
}
