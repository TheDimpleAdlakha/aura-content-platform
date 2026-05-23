package com.blog.platform.repository;

import com.blog.platform.model.BlogPost;
import com.blog.platform.model.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BlogPostRepository extends JpaRepository<BlogPost, Long> {
    
    List<BlogPost> findByCategory(Category category);
    
    List<BlogPost> findByStatusOrderByPublishDateDesc(String status);
    
    @Query("SELECT p FROM BlogPost p WHERE p.status = 'PUBLISHED' AND " +
           "(LOWER(p.title) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(p.subtitle) LIKE LOWER(CONCAT('%', :query, '%')))")
    List<BlogPost> searchPosts(@Param("query") String query);
}
