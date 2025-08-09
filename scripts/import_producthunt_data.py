#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ProductHunt数据导入脚本
将JSON数据转换为TypeScript格式并导入到项目中
"""

import json
import os
from datetime import datetime
from typing import List, Dict, Any

def convert_json_to_typescript(json_file: str, output_file: str):
    """将JSON数据转换为TypeScript格式"""
    
    # 读取JSON数据
    with open(json_file, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    # 生成TypeScript代码
    ts_code = f'''// Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
// SPDX-License-Identifier: MIT

import type {{ ProjectCard }} from '~/types/project-card';

/**
 * ProductHunt AI项目数据库
 * 包含{len(data)}个AI相关项目，涵盖企业全链条场景
 * 数据来源：ProductHunt平台爬取
 * 更新时间：{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}
 */

export const PRODUCTHUNT_AI_PROJECTS: ProjectCard[] = [
'''
    
    # 转换每个项目
    for i, project in enumerate(data):
        ts_code += f'''  {{
    id: {project['id']},
    title: "{project['title']}",
    subtitle: "{project['subtitle']}",
    role: "{project['role']}",
    company: "{project['company']}",
    experience: "{project['experience']}",
    skills: {json.dumps(project['skills'], ensure_ascii=False)},
    tags: {json.dumps(project['tags'], ensure_ascii=False)},
    categories: {json.dumps(project['categories'], ensure_ascii=False)},
    rating: {project['rating']},
    reviews: {project['reviews']},
    roi: "{project['roi']}",
    cost: "{project['cost']}",
    implementation: "{project['implementation']}",
    priority: "{project['priority']}",
    status: "{project['status']}",
    isActive: {str(project['isActive']).lower()},
    isFeatured: {str(project['isFeatured']).lower()},
    sortOrder: {project['sortOrder']},
    createdAt: new Date('{project['createdAt']}'),
    updatedAt: new Date('{project['updatedAt']}')
  }}{',' if i < len(data) - 1 else ''}
'''
    
    ts_code += '''];

/**
 * 获取所有ProductHunt AI项目
 */
export function getAllProductHuntProjects(): ProjectCard[] {
  return PRODUCTHUNT_AI_PROJECTS;
}

/**
 * 按分类获取项目
 */
export function getProjectsByCategory(category: string): ProjectCard[] {
  return PRODUCTHUNT_AI_PROJECTS.filter(project => 
    project.categories?.includes(category)
  );
}

/**
 * 搜索项目
 */
export function searchProjects(query: string): ProjectCard[] {
  const queryLower = query.toLowerCase();
  return PRODUCTHUNT_AI_PROJECTS.filter(project => {
    const searchableText = [
      project.title,
      project.subtitle,
      project.role,
      project.company,
      project.experience,
      ...project.skills,
      ...(project.tags || [])
    ].join(' ').toLowerCase();
    
    return searchableText.includes(queryLower);
  });
}

/**
 * 获取推荐项目
 */
export function getRecommendedProjects(limit: number = 6): ProjectCard[] {
  return PRODUCTHUNT_AI_PROJECTS
    .filter(project => project.isFeatured)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

/**
 * 获取热门项目
 */
export function getPopularProjects(limit: number = 10): ProjectCard[] {
  return PRODUCTHUNT_AI_PROJECTS
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, limit);
}

/**
 * 获取高ROI项目
 */
export function getHighROIProjects(limit: number = 10): ProjectCard[] {
  return PRODUCTHUNT_AI_PROJECTS
    .filter(project => project.priority === 'high')
    .sort((a, b) => {
      const aROI = int(a.roi.replace('%', ''))
      const bROI = int(b.roi.replace('%', ''))
      return bROI - aROI
    })
    .slice(0, limit);
}

/**
 * 按技能搜索项目
 */
export function searchBySkills(skills: string[]): ProjectCard[] {
  return PRODUCTHUNT_AI_PROJECTS.filter(project => {
    return skills.some(skill => 
      project.skills.some(projectSkill => 
        projectSkill.toLowerCase().includes(skill.toLowerCase())
      )
    );
  });
}

/**
 * 获取项目统计信息
 */
export function getProjectStats() {
  const total = PRODUCTHUNT_AI_PROJECTS.length;
  const categories = {};
  const companies = {};
  const avgRating = PRODUCTHUNT_AI_PROJECTS.reduce((sum, p) => sum + p.rating, 0) / total;
  const avgROI = PRODUCTHUNT_AI_PROJECTS.reduce((sum, p) => {
    const roi = int(p.roi.replace('%', ''))
    return sum + roi
  }, 0) / total;
  
  PRODUCTHUNT_AI_PROJECTS.forEach(project => {
    project.categories?.forEach(cat => {
      categories[cat] = categories.get(cat, 0) + 1;
    });
    companies[project.company] = companies.get(project.company, 0) + 1;
  });
  
  return {
    total,
    categories,
    companies,
    avgRating: round(avgRating, 2),
    avgROI: round(avgROI, 2)
  };
}
'''
    
    # 写入TypeScript文件
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(ts_code)
    
    print(f"TypeScript文件已生成: {output_file}")

def main():
    """主函数"""
    # 查找最新的JSON文件
    data_dir = "zhilink-platform/data"
    json_files = [f for f in os.listdir(data_dir) if f.endswith('.json') and 'producthunt' in f]
    
    if not json_files:
        print("未找到ProductHunt数据文件")
        return
    
    # 使用最新的文件
    latest_file = max(json_files, key=lambda x: os.path.getctime(os.path.join(data_dir, x)))
    json_file = os.path.join(data_dir, latest_file)
    
    # 输出TypeScript文件
    output_file = "src/data/producthunt-ai-projects-full.ts"
    
    print(f"正在处理文件: {json_file}")
    convert_json_to_typescript(json_file, output_file)
    
    print("数据导入完成！")
    print(f"生成的文件: {output_file}")
    print("请将此文件的内容替换到 src/data/producthunt-ai-projects.ts 中")

if __name__ == "__main__":
    main() 