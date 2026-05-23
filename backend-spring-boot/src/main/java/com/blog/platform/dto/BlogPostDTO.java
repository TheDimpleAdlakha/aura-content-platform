package com.blog.platform.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BlogPostDTO {
    private String id; // Represents the slug ID (string conversion of long id or custom title slug)
    private Long numericId; // Original database ID
    private String title;
    private String subtitle;
    private String content;
    private String author;
    private String category;
    private List<String> tags;
    private Integer views;
    private Integer likes;
    private String status;
    private LocalDateTime publishDate;
    private List<CommentDTO> comments;
}
