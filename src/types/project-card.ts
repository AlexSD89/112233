// Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
// SPDX-License-Identifier: MIT

/**
 * 项目卡片核心数据类型
 * 统一的项目卡片数据模型，用于前端展示和后端API
 */
export interface ProjectCard {
  // 基础信息
  id: number | string;
  title: string;
  subtitle: string;
  role: string;
  company: string;
  experience: string;
  
  // 技能和标签
  skills: string[];
  tags: string[];
  categories: string[];
  
  // 评分和评价
  rating: number;
  reviews: number;
  matchRate?: number; // 对话界面专用
  
  // 商业信息
  roi: string;
  cost: string;
  implementation: string;
  priority: 'high' | 'medium' | 'low';
  status: 'available' | 'busy' | 'offline';
  
  // 展示控制
  isActive: boolean;
  isFeatured: boolean;
  sortOrder: number;
  
  // 时间戳
  createdAt: Date;
  updatedAt: Date;
}

/**
 * API请求参数 - 卡片过滤器
 */
export interface CardFilters {
  category?: string;
  priority?: string;
  status?: string;
  minRating?: number;
  maxCost?: string;
  skills?: string[];
  tags?: string[];
}

/**
 * API请求参数 - 推荐参数
 */
export interface RecommendationParams {
  query: string;
  limit?: number;
  category?: string;
  skills?: string[];
  userHistory?: string[];
}

/**
 * API响应格式 - 项目卡片响应
 */
export interface ProjectCardResponse {
  success: boolean;
  data: ProjectCard[];
  total: number;
  page?: number;
  limit?: number;
  error?: string;
}

/**
 * 项目卡片统计信息
 */
export interface ProjectCardStats {
  total: number;
  byCategory: Record<string, number>;
  byPriority: Record<string, number>;
  byStatus: Record<string, number>;
  averageRating: number;
  averageROI: string;
}

/**
 * 项目卡片排序选项
 */
export type SortOption = 
  | 'rating'
  | 'reviews'
  | 'roi'
  | 'cost'
  | 'implementation'
  | 'createdAt'
  | 'updatedAt'
  | 'matchRate';

/**
 * 项目卡片排序方向
 */
export type SortDirection = 'asc' | 'desc';

/**
 * 项目卡片排序配置
 */
export interface SortConfig {
  field: SortOption;
  direction: SortDirection;
}

/**
 * 项目卡片搜索配置
 */
export interface SearchConfig {
  query: string;
  filters: CardFilters;
  sort: SortConfig;
  page: number;
  limit: number;
}

/**
 * 项目卡片缓存项
 */
export interface ProjectCardCacheItem {
  data: ProjectCard[];
  timestamp: number;
  expiresAt: number;
}

/**
 * 项目卡片推荐结果
 */
export interface RecommendationResult {
  cards: ProjectCard[];
  score: number;
  reason: string;
  category: string;
}

/**
 * 项目卡片比较项
 */
export interface ProjectCardComparison {
  id: string;
  cards: ProjectCard[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * 项目卡片用户交互
 */
export interface ProjectCardInteraction {
  cardId: string | number;
  userId?: string;
  type: 'view' | 'like' | 'dislike' | 'compare' | 'hire';
  timestamp: Date;
  metadata?: Record<string, any>;
}

/**
 * 项目卡片分析数据
 */
export interface ProjectCardAnalytics {
  cardId: string | number;
  views: number;
  likes: number;
  dislikes: number;
  compares: number;
  hires: number;
  conversionRate: number;
  averageSessionTime: number;
  lastUpdated: Date;
} 