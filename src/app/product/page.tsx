// Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
// SPDX-License-Identifier: MIT

"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Star, Clock, Users, TrendingUp } from 'lucide-react';
import { useProjectCards } from '~/hooks/use-project-cards';
import type { ProjectCard } from '~/types/project-card';

/**
 * 智链市场页面
 * 展示所有可用的AI专家和解决方案
 */
export default function ProductPage() {
  const { 
    filteredCards, 
    loading, 
    error, 
    searchCards, 
    filterByCategory,
    clearError 
  } = useProjectCards();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // 动态计算分类统计
  const categories = [
    { id: 'all', name: '全部', count: filteredCards.length },
    { id: '客户服务', name: '客户服务', count: filteredCards.filter(card => card.categories?.includes('客户服务')).length },
    { id: '销售优化', name: '销售优化', count: filteredCards.filter(card => card.categories?.includes('销售优化')).length },
    { id: '数据分析', name: '数据分析', count: filteredCards.filter(card => card.categories?.includes('数据分析')).length },
    { id: '技术架构', name: '技术架构', count: filteredCards.filter(card => card.categories?.includes('技术架构')).length },
    { id: '合规管理', name: '合规管理', count: filteredCards.filter(card => card.categories?.includes('合规管理')).length },
  ];

  /**
   * 处理搜索
   */
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      searchCards(query);
    } else {
      filterByCategory(selectedCategory);
    }
  };

  /**
   * 处理分类切换
   */
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    filterByCategory(category);
  };

  return (
    <div className="min-h-screen bg-[#111827] text-white">
      <main className="mx-auto max-w-7xl px-4 py-12">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10">
            <TrendingUp className="h-8 w-8 text-blue-400" />
          </div>
          <h1 className="text-5xl font-bold">智链市场</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-400">
            专业的AI解决方案推荐平台，帮助企业主找到最适合的AI工具和服务
          </p>
        </div>

        {/* 搜索和筛选 */}
        <div className="mb-8 space-y-4">
          {/* 搜索栏 */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="搜索AI专家和解决方案..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500/20"
            />
          </div>

          {/* 分类筛选 */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* 错误提示 */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-red-400">{error}</span>
              <button onClick={clearError} className="text-red-400 hover:text-red-300">
                ✕
              </button>
            </div>
          </div>
        )}

        {/* 项目卡片网格 */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 animate-pulse">
                <div className="h-4 bg-white/10 rounded mb-4"></div>
                <div className="h-3 bg-white/10 rounded mb-2"></div>
                <div className="h-3 bg-white/10 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCards.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-blue-500/20 transition-all duration-300"
              >
                {/* 卡片头部 */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-sm text-blue-400">{card.subtitle}</p>
                    <p className="text-xs text-gray-400">{card.role}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-300">{card.rating}</span>
                  </div>
                </div>

                {/* 技能标签 */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {card.skills.slice(0, 3).map((skill, i) => (
                      <span key={i} className="px-2 py-1 rounded text-xs bg-white/10 text-gray-300">
                        {skill}
                      </span>
                    ))}
                    {card.skills.length > 3 && (
                      <span className="px-2 py-1 rounded text-xs bg-white/10 text-gray-300">
                        +{card.skills.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* 商业信息 */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="text-center p-2 rounded bg-blue-500/10 border border-blue-500/20">
                    <div className="text-sm font-bold text-blue-400">{card.roi}</div>
                    <div className="text-xs text-gray-400">ROI提升</div>
                  </div>
                  <div className="text-center p-2 rounded bg-green-500/10 border border-green-500/20">
                    <div className="text-sm font-bold text-green-400">{card.cost}</div>
                    <div className="text-xs text-gray-400">年度成本</div>
                  </div>
                </div>

                {/* 底部信息 */}
                <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-3 h-3" />
                    <span>{card.implementation}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-3 h-3" />
                    <span>{card.reviews} 评价</span>
                  </div>
                </div>

                {/* 操作按钮 */}
                <div className="flex space-x-2">
                  <button className="flex-1 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded text-sm font-medium transition-colors">
                    立即雇佣
                  </button>
                  <button className="px-3 py-2 bg-white/10 hover:bg-white/20 text-gray-300 rounded text-sm transition-colors">
                    详情
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* 空状态 */}
        {!loading && filteredCards.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">暂无匹配的项目</div>
            <button 
              onClick={() => handleCategoryChange('all')}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded transition-colors"
            >
              查看全部项目
            </button>
          </div>
        )}
      </main>
    </div>
  );
}