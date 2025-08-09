// Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
// SPDX-License-Identifier: MIT

import type { ProjectCard, CardFilters, ProjectCardResponse, RecommendationParams } from '~/types/project-card';
import { PRODUCTHUNT_AI_PROJECTS, getAllProductHuntProjects, getProjectsByCategory, searchProjects, getRecommendedProjects } from '~/data/producthunt-ai-projects';

/**
 * 模拟数据库数据 - 项目卡片库
 * 包含AI专家和解决方案的完整信息
 */
const MOCK_PROJECT_CARDS: ProjectCard[] = [
  {
    id: 1,
    title: "智能客服助手",
    subtitle: "Sarah Chen",
    role: "客户服务专家",
    company: "智链科技",
    experience: "5年+ 客服自动化经验",
    skills: ["24/7服务", "多语言支持", "情感分析", "智能路由"],
    tags: ["客服", "自动化", "多语言"],
    categories: ["客户服务", "AI助手"],
    matchRate: 95,
    rating: 4.9,
    reviews: 156,
    roi: "300%",
    cost: "¥50,000/年",
    implementation: "2周",
    priority: "high",
    status: "available",
    isActive: true,
    isFeatured: true,
    sortOrder: 1,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-12-01')
  },
  {
    id: 2,
    title: "销售AI助手",
    subtitle: "David Wang",
    role: "销售优化专家",
    company: "智链科技",
    experience: "3年+ 销售AI经验",
    skills: ["线索评分", "预测分析", "自动化跟进", "客户画像"],
    tags: ["销售", "预测", "自动化"],
    categories: ["销售优化", "AI助手"],
    matchRate: 88,
    rating: 4.7,
    reviews: 89,
    roi: "250%",
    cost: "¥65,000/年",
    implementation: "3周",
    priority: "medium",
    status: "available",
    isActive: true,
    isFeatured: false,
    sortOrder: 2,
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-11-15')
  },
  {
    id: 3,
    title: "数据分析专家",
    subtitle: "Emma Liu",
    role: "数据分析师",
    company: "智链科技",
    experience: "4年+ 数据分析经验",
    skills: ["数据挖掘", "可视化", "预测建模", "业务洞察"],
    tags: ["数据分析", "可视化", "预测"],
    categories: ["数据分析", "商业智能"],
    matchRate: 92,
    rating: 4.8,
    reviews: 124,
    roi: "400%",
    cost: "¥80,000/年",
    implementation: "4周",
    priority: "high",
    status: "available",
    isActive: true,
    isFeatured: true,
    sortOrder: 3,
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-12-01')
  },
  {
    id: 4,
    title: "技术架构师",
    subtitle: "Alex Zhang",
    role: "解决方案架构师",
    company: "智链科技",
    experience: "6年+ 技术架构经验",
    skills: ["系统设计", "技术选型", "架构优化", "团队管理"],
    tags: ["架构", "技术", "系统"],
    categories: ["技术架构", "系统设计"],
    matchRate: 85,
    rating: 4.6,
    reviews: 78,
    roi: "350%",
    cost: "¥120,000/年",
    implementation: "6周",
    priority: "medium",
    status: "available",
    isActive: true,
    isFeatured: false,
    sortOrder: 4,
    createdAt: new Date('2024-04-01'),
    updatedAt: new Date('2024-11-20')
  },
  {
    id: 5,
    title: "合规专家",
    subtitle: "Lisa Wang",
    role: "合规与法律专家",
    company: "智链科技",
    experience: "5年+ 合规管理经验",
    skills: ["法律合规", "风险评估", "政策解读", "合同审查"],
    tags: ["合规", "法律", "风险"],
    categories: ["合规管理", "法律服务"],
    matchRate: 90,
    rating: 4.9,
    reviews: 95,
    roi: "280%",
    cost: "¥90,000/年",
    implementation: "3周",
    priority: "medium",
    status: "available",
    isActive: true,
    isFeatured: false,
    sortOrder: 5,
    createdAt: new Date('2024-05-01'),
    updatedAt: new Date('2024-12-01')
  }
];

/**
 * 项目卡片服务类
 * 提供统一的数据访问接口，支持缓存和智能推荐
 */
class ProjectCardService {
  private cache = new Map<string, ProjectCard[]>();
  private cacheTimeout = 5 * 60 * 1000; // 5分钟缓存

  /**
   * 获取所有项目卡片
   * @param filters 可选的过滤条件
   * @returns 项目卡片数组
   */
  async getAllCards(filters?: CardFilters): Promise<ProjectCard[]> {
    const cacheKey = `all_${JSON.stringify(filters || {})}`;
    
    // 检查缓存
    if (this.cache.has(cacheKey)) {
      const cached = this.cache.get(cacheKey)!;
      return cached;
    }
    
    // 模拟API调用延迟
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // 合并原有数据和ProductHunt数据
    let cards = [...MOCK_PROJECT_CARDS, ...PRODUCTHUNT_AI_PROJECTS];
    
    // 应用过滤器
    if (filters) {
      cards = this.applyFilters(cards, filters);
    }
    
    // 缓存结果
    this.cache.set(cacheKey, cards);
    
    // 设置缓存过期
    setTimeout(() => {
      this.cache.delete(cacheKey);
    }, this.cacheTimeout);
    
    return cards;
  }

  /**
   * 智能推荐项目卡片
   * @param params 推荐参数
   * @returns 推荐的项目卡片数组
   */
  async getRecommendations(params: RecommendationParams): Promise<ProjectCard[]> {
    const { query, userHistory, limit = 6 } = params;
    
    // 优先使用ProductHunt数据中的推荐项目
    if (!query && !userHistory) {
      return getRecommendedProjects(limit);
    }
    
    const allCards = await this.getAllCards();
    
    // 基于用户查询进行智能匹配
    const recommendations = this.rankByRelevance(allCards, query, userHistory);
    
    return recommendations.slice(0, limit);
  }

  /**
   * 按类别获取项目卡片
   * @param category 类别名称
   * @returns 项目卡片数组
   */
  async getByCategory(category: string): Promise<ProjectCard[]> {
    // 优先使用ProductHunt数据
    const productHuntCards = getProjectsByCategory(category);
    if (productHuntCards.length > 0) {
      return productHuntCards;
    }
    
    return this.getAllCards({ category });
  }

  /**
   * 搜索项目卡片
   * @param query 搜索关键词
   * @returns 匹配的项目卡片数组
   */
  async search(query: string): Promise<ProjectCard[]> {
    // 优先使用ProductHunt数据搜索
    const productHuntResults = searchProjects(query);
    if (productHuntResults.length > 0) {
      return productHuntResults;
    }
    
    const allCards = await this.getAllCards();
    return this.filterBySearch(allCards, query);
  }

  /**
   * 应用过滤器
   * @param cards 原始卡片数组
   * @param filters 过滤条件
   * @returns 过滤后的卡片数组
   */
  private applyFilters(cards: ProjectCard[], filters: CardFilters): ProjectCard[] {
    return cards.filter(card => {
      if (filters.category && !card.categories?.includes(filters.category)) {
        return false;
      }
      if (filters.priority && card.priority !== filters.priority) {
        return false;
      }
      if (filters.status && card.status !== filters.status) {
        return false;
      }
      if (filters.minRating && card.rating < filters.minRating) {
        return false;
      }
      return true;
    });
  }

  /**
   * 智能排序算法
   * @param cards 卡片数组
   * @param query 用户查询
   * @param userHistory 用户历史
   * @returns 排序后的卡片数组
   */
  private rankByRelevance(cards: ProjectCard[], query: string, userHistory?: string[]): ProjectCard[] {
    return cards.map(card => {
      let score = 0;
      
      // 基于查询关键词匹配
      const queryLower = query.toLowerCase();
      const searchableText = [
        card.title,
        card.subtitle,
        card.role,
        card.company,
        card.experience,
        ...card.skills,
        ...(card.tags || [])
      ].join(' ').toLowerCase();
      
      // 关键词匹配得分
      if (searchableText.includes(queryLower)) {
        score += 10;
      }
      
      // 技能匹配得分
      const skillMatches = card.skills.filter((skill: string) => 
        skill.toLowerCase().includes(queryLower)
      ).length;
      score += skillMatches * 5;
      
      // 标签匹配得分
      const tagMatches = (card.tags || []).filter((tag: string) => 
        tag.toLowerCase().includes(queryLower)
      ).length;
      score += tagMatches * 3;
      
      // 优先级得分
      if (card.priority === 'high') score += 2;
      if (card.isFeatured) score += 1;
      
      // 评分得分
      score += card.rating;
      
      return { ...card, relevanceScore: score };
    })
    .sort((a, b) => (b as any).relevanceScore - (a as any).relevanceScore)
    .map(({ relevanceScore, ...card }) => card);
  }

  /**
   * 搜索过滤
   * @param cards 卡片数组
   * @param query 搜索关键词
   * @returns 匹配的卡片数组
   */
  private filterBySearch(cards: ProjectCard[], query: string): ProjectCard[] {
    const queryLower = query.toLowerCase();
    
    return cards.filter(card => {
      const searchableText = [
        card.title,
        card.subtitle,
        card.role,
        card.company,
        card.experience,
        ...card.skills,
        ...(card.tags || [])
      ].join(' ').toLowerCase();
      
      return searchableText.includes(queryLower);
    });
  }

  /**
   * 清除缓存
   */
  clearCache(): void {
    this.cache.clear();
  }
}

// 导出单例实例
export const projectCardService = new ProjectCardService(); 