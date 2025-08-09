// Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
// SPDX-License-Identifier: MIT

import { useState, useEffect, useCallback } from 'react';
import type { ProjectCard, CardFilters, RecommendationParams } from '~/types/project-card';

/**
 * 项目卡片状态管理Hook
 * 提供统一的数据访问接口，支持缓存和智能推荐
 */
interface UseProjectCardsReturn {
  // 数据状态
  allCards: ProjectCard[];
  recommendations: ProjectCard[];
  filteredCards: ProjectCard[];
  
  // 加载状态
  loading: boolean;
  error: string | null;
  
  // 操作方法
  fetchAllCards: (filters?: CardFilters) => Promise<void>;
  fetchRecommendations: (params: RecommendationParams) => Promise<void>;
  searchCards: (query: string) => Promise<void>;
  filterByCategory: (category: string) => void;
  clearError: () => void;
}

export function useProjectCards(): UseProjectCardsReturn {
  const [allCards, setAllCards] = useState<ProjectCard[]>([]);
  const [recommendations, setRecommendations] = useState<ProjectCard[]>([]);
  const [filteredCards, setFilteredCards] = useState<ProjectCard[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  /**
   * 获取所有项目卡片
   */
  const fetchAllCards = useCallback(async (filters?: CardFilters) => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams({ mode: 'all' });
      
      if (filters?.category) params.append('category', filters.category);
      if (filters?.priority) params.append('priority', filters.priority);
      if (filters?.status) params.append('status', filters.status);
      if (filters?.minRating) params.append('minRating', filters.minRating.toString());
      if (filters?.maxCost) params.append('maxCost', filters.maxCost);

      const response = await fetch(`/api/project-cards?${params}`);
      const result = await response.json();

      if (result.success) {
        setAllCards(result.data);
        setFilteredCards(result.data);
      } else {
        setError(result.error || '获取数据失败');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '网络错误');
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * 获取智能推荐
   */
  const fetchRecommendations = useCallback(async (params: RecommendationParams) => {
    setLoading(true);
    setError(null);
    
    try {
      const searchParams = new URLSearchParams({ 
        mode: 'recommend',
        query: params.query
      });
      
      if (params.limit) searchParams.append('limit', params.limit.toString());

      const response = await fetch(`/api/project-cards?${searchParams}`);
      const result = await response.json();

      if (result.success) {
        setRecommendations(result.data);
      } else {
        setError(result.error || '获取推荐失败');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '网络错误');
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * 搜索项目卡片
   */
  const searchCards = useCallback(async (query: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams({ 
        mode: 'search',
        query 
      });

      const response = await fetch(`/api/project-cards?${params}`);
      const result = await response.json();

      if (result.success) {
        setFilteredCards(result.data);
      } else {
        setError(result.error || '搜索失败');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '网络错误');
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * 按类别筛选
   */
  const filterByCategory = useCallback((category: string) => {
    if (category === 'all') {
      setFilteredCards(allCards);
    } else {
      const filtered = allCards.filter(card => 
        card.categories?.includes(category)
      );
      setFilteredCards(filtered);
    }
  }, [allCards]);

  // 初始化时获取所有卡片
  useEffect(() => {
    fetchAllCards();
  }, [fetchAllCards]);

  return {
    allCards,
    recommendations,
    filteredCards,
    loading,
    error,
    fetchAllCards,
    fetchRecommendations,
    searchCards,
    filterByCategory,
    clearError,
  };
} 