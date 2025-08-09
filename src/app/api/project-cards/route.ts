// Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
// SPDX-License-Identifier: MIT

import { NextRequest, NextResponse } from 'next/server';
import { projectCardService } from '~/services/project-card-service';
import type { ProjectCardResponse, RecommendationParams } from '~/types/project-card';

/**
 * 项目卡片API路由
 * 支持多种模式：all, recommend, search, category
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const mode = searchParams.get('mode'); // 'all' | 'recommend' | 'search' | 'category'
    const query = searchParams.get('query') || '';
    const category = searchParams.get('category') || '';
    const priority = searchParams.get('priority') || '';
    const status = searchParams.get('status') || '';
    const minRating = searchParams.get('minRating');
    const maxCost = searchParams.get('maxCost');
    const limit = searchParams.get('limit');

    let data: any[] = [];
    let total: number | undefined;

    switch (mode) {
      case 'all':
        data = await projectCardService.getAllCards({
          category: category || undefined,
          priority: priority || undefined,
          status: status || undefined,
          minRating: minRating ? parseInt(minRating) : undefined,
          maxCost: maxCost || undefined,
        });
        total = data.length;
        break;

      case 'recommend':
        const recommendParams: RecommendationParams = {
          query,
          limit: limit ? parseInt(limit) : 6
        };
        data = await projectCardService.getRecommendations(recommendParams);
        break;

      case 'search':
        data = await projectCardService.search(query);
        total = data.length;
        break;

      case 'category':
        data = await projectCardService.getByCategory(category);
        total = data.length;
        break;

      default:
        data = await projectCardService.getAllCards();
        total = data.length;
    }

    const response: ProjectCardResponse = {
      success: true,
      data,
      total: total || data.length,
    };

    return NextResponse.json(response);

  } catch (error) {
    console.error('Project cards API error:', error);
    
    const errorResponse: ProjectCardResponse = {
      success: false,
      data: [],
      total: 0,
      error: error instanceof Error ? error.message : 'Unknown error',
    };

    return NextResponse.json(errorResponse, { status: 500 });
  }
}

/**
 * 清除缓存API
 */
export async function DELETE() {
  try {
    projectCardService.clearCache();
    return NextResponse.json({ 
      success: true, 
      message: 'Cache cleared successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to clear cache',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
} 