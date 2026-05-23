package com.blog.platform.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardStatsDTO {
    private Long totalViews;
    private Long totalLikes;
    private Long totalComments;
    private Long postCount;
    private Map<String, Integer> categoryDistribution;
}
