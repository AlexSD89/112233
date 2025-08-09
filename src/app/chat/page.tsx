// Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
// SPDX-License-Identifier: MIT

"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, TrendingUp, Users, Target, Clock, CheckCircle, ArrowLeft, MessageCircle, Search, Share2, FileText, Zap, Activity, X, ZapIcon, BarChart3, RefreshCw, Star, Heart, Scale, Image } from 'lucide-react';
import Link from 'next/link';

import { Button } from "~/components/ui/button";
import { ZhilinkLogo } from "~/components/zhilink-logo";
import { useProjectCards } from "~/hooks/use-project-cards";

// 现代灰色科技风配色体系 - 优雅对比方案
const COLORS = {
  deepSpace: '#05080e', // 极深蓝黑
  spaceDeep: '#0f172a', // Slate-900
  spaceMedium: '#1e293b', // Slate-800
  accentInteractive: '#22d3ee', // 青色主色
  accentWarm: '#06b6d4', // 深青色
  accentSuccess: '#10b981', // 绿色
  textPrimary: '#f1f5f9', // Slate-100
  textSecondary: '#94a3b8', // Slate-400
  cardBg: 'rgba(15, 23, 42, 0.8)', // Slate-900 半透明
  cardBorder: 'rgba(34, 211, 238, 0.3)', // 青色边框
  cardHover: 'rgba(34, 211, 238, 0.2)', // 青色悬停
  glassBlur: '20px',
};

// Cmd+K 指令面板组件
function CommandPalette({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  
  const commands = [
    { id: 'analyze', title: '分析需求', description: '深度分析企业需求', icon: <Target className="w-4 h-4" /> },
    { id: 'compare', title: '方案对比', description: '对比不同AI解决方案', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'roi', title: 'ROI计算', description: '计算投资回报率', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'share', title: '分享会话', description: '生成会话快照链接', icon: <Share2 className="w-4 h-4" /> },
    { id: 'export', title: '导出报告', description: '导出详细分析报告', icon: <FileText className="w-4 h-4" /> },
  ];

  const filteredCommands = commands.filter(cmd => 
    cmd.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cmd.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-2xl mx-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center space-x-3 mb-4">
          <Search className="w-5 h-5 text-cyan-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索指令... (Cmd+K)"
            className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none text-lg"
            autoFocus
          />
        </div>
        
        <div className="space-y-2">
          {filteredCommands.map((command) => (
            <motion.button
              key={command.id}
              whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
              className="w-full flex items-center space-x-3 p-3 rounded-lg text-left hover:bg-white/5 transition-colors"
            >
              <div className="text-cyan-400">{command.icon}</div>
              <div>
                <div className="text-white font-medium">{command.title}</div>
                <div className="text-gray-400 text-sm">{command.description}</div>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

// 数据洪流动画组件
function DataFlowAnimation() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-0 left-0 w-full h-full">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-300/30 rounded-full"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
              y: -10,
            }}
            animate={{
              y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 10,
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>
    </div>
  );
}

// 行动计划预览组件
function ActionPlanPreview({ plan, onConfirm }: { plan: any; onConfirm: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-4 p-4 bg-white/3 rounded-lg border border-white/8"
    >
      <div className="flex items-center space-x-2 mb-3">
        <Zap className="w-4 h-4 text-cyan-400" />
        <span className="text-sm font-medium text-gray-100">行动计划预览</span>
      </div>
      <div className="text-sm text-gray-300 mb-3">{plan.description}</div>
      <div className="flex space-x-2">
        <Button size="sm" onClick={onConfirm} className="bg-cyan-600 hover:bg-cyan-700 text-white">
          确认执行
        </Button>
        <Button size="sm" variant="outline" className="border-white/15 text-white hover:bg-white/5">
          修改计划
        </Button>
      </div>
    </motion.div>
  );
}

// 引用式回复组件
function CitationReply({ message, citations }: { message: string; citations: any[] }) {
  return (
    <div className="space-y-3">
      <div className="text-sm text-gray-100">{message}</div>
      <div className="space-y-2">
        <div className="text-xs text-gray-400">信息来源:</div>
        {citations.map((citation, index) => (
          <div key={index} className="p-2 bg-white/3 rounded border border-white/8">
            <div className="text-xs text-cyan-400 font-medium">{citation.title}</div>
            <div className="text-xs text-gray-400">{citation.source}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 项目简介组件
function ProjectDescription({ 
  project, 
  isVisible, 
  onClose 
}: { 
  project: any; 
  isVisible: boolean; 
  onClose: () => void; 
}) {
  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.2 }}
        className="absolute z-50 top-full left-0 right-0 mt-2 bg-gradient-to-br from-gray-900/95 to-gray-800/95 backdrop-blur-md rounded-xl border border-white/20 shadow-2xl shadow-black/50 p-4 max-w-sm"
        onMouseLeave={onClose}
      >
        {/* 简介头部 */}
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-white">{project.title}</h4>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        {/* 项目描述 */}
        <div className="mb-3">
          <p className="text-xs text-gray-300 leading-relaxed">
            {project.subtitle || 'AI驱动的智能解决方案，专为企业数字化转型设计。'}
          </p>
        </div>

        {/* 核心技能 */}
        <div className="mb-3">
          <div className="text-xs text-gray-400 mb-1">核心技能</div>
          <div className="flex flex-wrap gap-1">
            {project.skills?.slice(0, 3).map((skill: string, i: number) => (
              <span key={i} className="px-2 py-1 rounded text-xs bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* 商业指标 */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="text-center p-2 rounded bg-cyan-500/10 border border-cyan-500/20">
            <div className="text-sm font-bold text-cyan-300">{project.roi}</div>
            <div className="text-xs text-gray-400">ROI提升</div>
          </div>
          <div className="text-center p-2 rounded bg-emerald-500/10 border border-emerald-500/20">
            <div className="text-sm font-bold text-emerald-300">{project.cost}</div>
            <div className="text-xs text-gray-400">年度成本</div>
          </div>
        </div>

        {/* 实施信息 */}
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>⏱️ 实施时间: {project.implementation}</span>
          <span>💬 {project.reviews} 评价</span>
        </div>

        {/* 操作按钮 */}
        <div className="flex space-x-2 mt-3">
          <button className="flex-1 px-3 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded text-xs font-medium transition-colors">
            立即雇佣
          </button>
          <button className="px-3 py-2 bg-white/10 hover:bg-white/20 text-gray-300 rounded text-xs transition-colors">
            查看详情
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

// 主聊天界面组件
export default function ChatPage() {
  // AI专家团队状态 - 重新定位角色
  const [experts, setExperts] = useState([
    {
      name: "Alex",
      role: "需求分析师",
      status: "idle",
      avatar: "A",
      color: "bg-gradient-to-br from-slate-600 to-cyan-500",
      currentTask: "",
      description: "负责深入分析客户需求，制定详细的咨询计划"
    },
    {
      name: "Kula", 
      role: "技术架构师",
      status: "idle",
      avatar: "K",
      color: "bg-gradient-to-br from-slate-600 to-cyan-500",
      currentTask: "",
      description: "设计最优技术方案，考虑技术栈和架构需求"
    },
    {
      name: "Leo",
      role: "可行性评估师", 
      status: "idle",
      avatar: "L",
      color: "bg-gradient-to-br from-emerald-500 to-teal-500",
      currentTask: "",
      description: "评估方案可行性，匹配预算和时间要求"
    },
    {
      name: "David",
      role: "财务预测师",
      status: "idle", 
      avatar: "D",
      color: "bg-gradient-to-br from-amber-500 to-orange-500",
      currentTask: "",
      description: "进行详细的财务分析，计算ROI和成本收益"
    },
    {
      name: "Emma",
      role: "交付经理",
      status: "idle",
      avatar: "E",
      color: "bg-gradient-to-br from-rose-500 to-pink-500",
      currentTask: "",
      description: "制定商务方案，管理合同和交付计划"
    },
    {
      name: "Morpheus",
      role: "人类AI转型官",
      status: "idle",
      avatar: "M",
      color: "bg-gradient-to-br from-slate-600 to-gray-600",
      currentTask: "",
      description: "提供高级人工咨询服务，处理复杂转型需求"
    }
  ]);

  // 消息类型定义
  type Message = {
    type: string;
    sender: string;
    message: string;
    timestamp: string;
    avatar: string;
    chips?: string[];
    actionPlan?: any;
    citations?: any[];
    structured?: any;
    color?: string; // 新增颜色属性
  };

  const [messages, setMessages] = useState<Message[]>([
    {
      type: 'ai',
      sender: 'Alex - 需求分析师',
      message: '您好！我是Alex，您的需求分析师。我可以帮助您深入分析业务需求、推荐技术方案、评估可行性、进行财务分析，并制定完整的商务方案。请告诉我您的具体需求，我将为您提供专业的咨询服务。',
      timestamp: new Date().toLocaleTimeString(),
      avatar: 'A',
      color: 'bg-gradient-to-br from-slate-600 to-cyan-500',
      chips: ['需求分析', '技术方案', '可行性评估', '财务分析', '商务方案']
    }
  ]);

  const [userInput, setUserInput] = useState("");
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [recLimit, setRecLimit] = useState(12);
  const [lastQuery, setLastQuery] = useState("");
  
  // 简介状态管理
  const [descriptionVisible, setDescriptionVisible] = useState<number | null>(null);
  
  // 交互状态管理
  const [interactionStates, setInteractionStates] = useState<{
    [key: number]: {
      liked: boolean;
      disliked: boolean;
      compared: boolean;
    }
  }>({});

  // 处理交互按钮点击
  const handleInteraction = (itemId: number, action: 'like' | 'dislike' | 'compare') => {
    setInteractionStates(prev => ({
      ...prev,
      [itemId]: {
        liked: action === 'like' ? !prev[itemId]?.liked : (prev[itemId]?.liked || false),
        disliked: action === 'dislike' ? !prev[itemId]?.disliked : (prev[itemId]?.disliked || false),
        compared: action === 'compare' ? !prev[itemId]?.compared : (prev[itemId]?.compared || false)
      }
    }));
  };

  // 推荐卡片数据 - 限制最多4个，添加分类标签和颜色主题
  const [recommendations] = useState([
    {
      id: 1,
      title: "智能客服系统",
      subtitle: "Sales Enhancement",
      role: "销售增强",
      company: "AI Solutions Inc",
      rating: 4.8,
      priority: "high",
      roi: "300%",
      cost: "¥50万/年",
      implementation: "2-3周",
      reviews: 156,
      matchRate: 95,
      skills: ["自然语言处理", "情感分析", "多语言支持"],
      category: "销售增强",
      theme: {
        primary: "from-slate-600 to-cyan-500",
        secondary: "from-slate-700 to-cyan-600", 
        glow: "from-slate-500/20 to-cyan-500/20",
        border: "border-cyan-500/30",
        hover: "hover:border-cyan-400/50"
      }
    },
    {
      id: 2,
      title: "财务自动化平台",
      subtitle: "Accounting & Finance",
      role: "会计财务",
      company: "FinanceTech Pro",
      rating: 4.6,
      priority: "high", 
      roi: "250%",
      cost: "¥30万/年",
      implementation: "1-2周",
      reviews: 89,
      matchRate: 92,
      skills: ["发票处理", "报表生成", "税务计算"],
      category: "会计财务",
      theme: {
        primary: "from-emerald-500 to-teal-500",
        secondary: "from-emerald-600 to-teal-600",
        glow: "from-emerald-500/20 to-teal-500/20",
        border: "border-emerald-500/30",
        hover: "hover:border-emerald-400/50"
      }
    },
    {
      id: 3,
      title: "数据分析仪表板",
      subtitle: "Business Intelligence",
      role: "商业智能",
      company: "DataViz Solutions",
      rating: 4.7,
      priority: "normal",
      roi: "180%",
      cost: "¥25万/年", 
      implementation: "3-4周",
      reviews: 203,
      matchRate: 88,
      skills: ["实时监控", "预测分析", "可视化"],
      category: "商业智能",
      theme: {
        primary: "from-slate-600 to-cyan-500",
        secondary: "from-slate-700 to-cyan-600",
        glow: "from-slate-500/20 to-cyan-500/20",
        border: "border-cyan-500/30",
        hover: "hover:border-cyan-400/50"
      }
    },
    {
      id: 4,
      title: "流程自动化工具",
      subtitle: "Process Automation",
      role: "流程优化",
      company: "Workflow AI",
      rating: 4.5,
      priority: "normal",
      roi: "200%",
      cost: "¥35万/年",
      implementation: "2-3周", 
      reviews: 67,
      matchRate: 85,
      skills: ["RPA", "工作流", "集成"],
      category: "流程优化",
      theme: {
        primary: "from-orange-500 to-amber-500",
        secondary: "from-orange-600 to-amber-600",
        glow: "from-orange-500/20 to-amber-500/20",
        border: "border-orange-500/30",
        hover: "hover:border-orange-400/50"
      }
    }
  ]);

  // 初始化加载默认推荐
  useEffect(() => {
    // 使用本地状态，不需要fetchRecommendations
  }, []);

  const sendMessage = () => {
    const content = userInput.trim();
    if (!content) return;

    // 添加用户消息
    setMessages(prev => [...prev, {
        type: "user",
        sender: "您",
        message: content,
        timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
      avatar: "U",
      color: "from-slate-700 to-cyan-600" // 用户消息颜色
    }]);

    setUserInput("");

    // 模拟AI回复
    setTimeout(() => {
      const aiResponse = generateAIResponse(content);
      const { name, avatar, color } = getAIRole(content);
      setMessages(prev => [...prev, {
        type: "ai",
        sender: name,
        message: aiResponse,
        timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
        avatar: avatar,
        color: color,
        chips: ["继续分析", "查看详情", "计算ROI", "获取报价"]
      }]);
    }, 1000);
  };

  const triggerExpertWorkflow = (expertIndex: number) => {
    setExperts((prev) => {
      if (expertIndex < 0 || expertIndex >= prev.length) return prev;
      const copy = [...prev];
      const current = copy[expertIndex]!;
      copy[expertIndex] = { 
        name: current.name,
        role: current.role,
        avatar: current.avatar,
        color: current.color,
        currentTask: current.currentTask,
        status: "working",
        description: current.description
      };
      return copy;
    });

    setTimeout(() => {
      setExperts((prev) => {
        if (expertIndex < 0 || expertIndex >= prev.length) return prev;
        const copy = [...prev];
        const current = copy[expertIndex]!;
        copy[expertIndex] = { 
          name: current.name,
          role: current.role,
          avatar: current.avatar,
          color: current.color,
          currentTask: current.currentTask,
          status: "completed",
          description: current.description
        };
        return copy;
      });
    }, 3000);
  };

  const generateAIResponse = (userMessage: string): string => {
    // 根据用户消息内容选择不同的AI角色回复
    if (userMessage.includes("需求") || userMessage.includes("问题") || userMessage.includes("目标")) {
      return "我来帮您分析需求。请告诉我您的具体业务目标、当前面临的挑战，以及期望达到的效果。这样我可以为您制定详细的咨询计划。";
    } else if (userMessage.includes("技术") || userMessage.includes("架构") || userMessage.includes("实现")) {
      return "基于您的需求，我来为您推荐合适的技术方案。我会考虑您的技术栈、预算和时间要求，提供最优的解决方案。";
    } else if (userMessage.includes("可行性") || userMessage.includes("匹配") || userMessage.includes("预算")) {
      return "让我评估一下方案的可行性。我需要了解您的预算范围、实施时间要求、组织架构情况，以及现有技术栈，来确保推荐方案与您的实际情况匹配。";
    } else if (userMessage.includes("财务") || userMessage.includes("收益") || userMessage.includes("ROI")) {
      return "我来为您进行详细的财务分析，包括投资回报率、成本收益分析、回本周期等。请提供一些基础数据，我可以生成详细的财务预测报告。";
    } else if (userMessage.includes("报价") || userMessage.includes("合同") || userMessage.includes("交付")) {
      return "基于前面的分析，我来为您制定完整的商务方案，包括详细报价、交付计划、合同条款等。我会确保方案既满足您的需求，又符合您的预算。";
    } else if (userMessage.includes("人工") || userMessage.includes("专家") || userMessage.includes("复杂")) {
      return "这个问题比较复杂，我建议转接我们的人工AI转型专家。他们拥有丰富的实战经验，可以为您提供更深入的分析和定制化方案。";
    } else {
      return "您好！我是您的AI咨询助手。我可以帮助您分析需求、推荐技术方案、评估可行性、进行财务分析，并制定商务方案。请告诉我您的具体需求。";
    }
  };

  // 获取AI角色信息 - 基于新的咨询流程
  const getAIRole = (userMessage: string) => {
    // 需求分析阶段
    if (userMessage.includes("需求") || userMessage.includes("问题") || userMessage.includes("目标") || userMessage.includes("想要")) {
      return { name: "Alex - 需求分析师", avatar: "A", color: "bg-gradient-to-br from-slate-600 to-cyan-500" };
    }
    
    // 技术方案阶段
    if (userMessage.includes("技术") || userMessage.includes("架构") || userMessage.includes("实现") || userMessage.includes("方案")) {
      return { name: "Kula - 技术架构师", avatar: "K", color: "bg-gradient-to-br from-slate-600 to-cyan-500" };
    }
    
    // 可行性评估阶段
    if (userMessage.includes("可行性") || userMessage.includes("匹配") || userMessage.includes("预算") || userMessage.includes("时间") || userMessage.includes("组织")) {
      return { name: "Leo - 可行性评估师", avatar: "L", color: "bg-gradient-to-br from-emerald-500 to-teal-500" };
    }
    
    // 财务预测阶段
    if (userMessage.includes("财务") || userMessage.includes("收益") || userMessage.includes("ROI") || userMessage.includes("成本") || userMessage.includes("投资")) {
      return { name: "David - 财务预测师", avatar: "D", color: "bg-gradient-to-br from-amber-500 to-orange-500" };
    }
    
    // 商务交付阶段
    if (userMessage.includes("报价") || userMessage.includes("合同") || userMessage.includes("交付") || userMessage.includes("商务") || userMessage.includes("价格")) {
      return { name: "Emma - 交付经理", avatar: "E", color: "bg-gradient-to-br from-rose-500 to-pink-500" };
    }
    
    // 人工介入阶段
    if (userMessage.includes("人工") || userMessage.includes("专家") || userMessage.includes("复杂") || userMessage.includes("高级")) {
      return { name: "Morpheus - 人类AI转型官", avatar: "M", color: "bg-gradient-to-br from-slate-600 to-gray-600" };
    }
    
    // 默认角色
    return { name: "Alex - 需求分析师", avatar: "A", color: "bg-gradient-to-br from-slate-600 to-cyan-500" };
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "idle": return "bg-gray-500";
      case "working": return "bg-amber-500";
      case "completed": return "bg-emerald-500";
      default: return "bg-gray-500";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "idle": return <Clock className="w-3 h-3" />;
      case "working": return <Sparkles className="w-3 h-3" />;
      case "completed": return <CheckCircle className="w-3 h-3" />;
      default: return <Clock className="w-3 h-3" />;
    }
  };

  const shareSession = () => {
    const sessionUrl = `${window.location.origin}/chat?session=${Date.now()}`;
    navigator.clipboard.writeText(sessionUrl);
    // 可以添加toast提示
  };

  // 文件上传状态
  const [uploadingFile, setUploadingFile] = useState(false);

  // 处理文件上传
  const handleFileUpload = (type: 'document' | 'image') => {
    const input = document.createElement('input');
    input.type = 'file';
    
    if (type === 'document') {
      input.accept = '.pdf,.doc,.docx,.txt,.md';
    } else {
      input.accept = 'image/*';
    }
    
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        setUploadingFile(true);
        
        // 模拟文件上传
        setTimeout(() => {
          setMessages(prev => [...prev, {
            type: "user",
            sender: "您",
            message: `已上传${type === 'document' ? '文档' : '截图'}: ${file.name}`,
            timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
            avatar: "U"
          }]);
          
          // 模拟AI分析文件
          setTimeout(() => {
            const aiResponse = type === 'document' 
              ? "我已分析您上传的文档，发现了以下关键信息：[文档分析结果]。基于这些信息，我建议..."
              : "我已分析您上传的截图，识别到以下内容：[图像分析结果]。根据这些信息，我推荐...";
            
            setMessages(prev => [...prev, {
              type: "ai",
              sender: "Alex - 需求分析师",
              message: aiResponse,
              timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
              avatar: "A",
              color: "bg-gradient-to-br from-slate-600 to-cyan-500",
              chips: ["继续分析", "查看详情", "生成报告"]
            }]);
          }, 2000);
          
          setUploadingFile(false);
        }, 1000);
      }
    };
    
    input.click();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(true);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
      style={{ background: `linear-gradient(135deg, ${COLORS.deepSpace} 0%, ${COLORS.spaceDeep} 50%, ${COLORS.deepSpace} 100%)` }}
    >
      <DataFlowAnimation />
      
      {/* 顶部导航 */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-cyan-600 flex items-center justify-center text-white font-semibold">
            AI
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-400">实时响应</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCommandPaletteOpen(true)}
            className="text-gray-400 hover:text-white"
          >
            <Search className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={shareSession}
            className="text-gray-400 hover:text-white"
          >
            <Share2 className="w-4 h-4" />
          </Button>
          {/* 人工咨询按钮 */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setMessages(prev => [...prev, {
                type: "ai",
                sender: "Morpheus - 人类AI转型官",
                message: "您好！我是人工AI转型专家。请告诉我您的具体需求，我会为您提供专业的咨询服务。",
                timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
                avatar: "M",
                color: "bg-gradient-to-br from-slate-600 to-gray-600"
              }]);
            }}
            className="text-amber-400 border-amber-400/30 hover:bg-amber-400/10 hover:text-amber-300"
          >
            <Users className="w-4 h-4 mr-1" />
            人工咨询
          </Button>
        </div>
      </div>

      {/* 主布局 - 响应式优化 */}
      <div className="grid grid-cols-12 h-[calc(100vh-80px)]">
        {/* 左侧面板 - AI专家团队状态中心 */}
        <div className="col-span-12 lg:col-span-2 bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-sm border-r border-cyan-500/30 p-4 overflow-y-auto">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center">
              <Users className="w-5 h-5 mr-2 text-cyan-400" />
              专家团队
            </h3>
            <p className="text-xs text-slate-400 mb-4">专业分工协作，确保服务质量</p>
          </div>

          <div className="relative">
            {/* 时间轴线条 */}
            <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/60 to-transparent"></div>
            
            <div className="space-y-4">
              {experts.map((expert, index) => (
              <motion.div
                  key={expert.name}
                  initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex items-start group cursor-pointer"
                  onClick={() => triggerExpertWorkflow(index)}
                >
                  {/* 状态指示灯 */}
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(expert.status)} border border-white/15 shadow-sm relative z-10 ml-3 mt-3 flex items-center justify-center`}>
                    {getStatusIcon(expert.status)}
                  </div>

                  <div className="ml-4 flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className={`w-10 h-10 rounded-full ${expert.color} flex items-center justify-center text-white text-lg font-bold shadow-lg border-2 border-white/20`}>
                        {expert.avatar}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-100">
                          {expert.name}
                        </div>
                        <div className="text-xs text-slate-400">
                          {expert.role}
                        </div>
                      </div>
                    </div>
                    
                    {/* 任务状态 */}
                    <div className="text-xs text-slate-400 mb-2">
                      {expert.status === "working" && expert.currentTask ? (
                        <div className="flex items-center">
                          <Activity className="w-3 h-3 mr-1 text-amber-400 animate-pulse" />
                          <span className="text-amber-400">{expert.currentTask}</span>
                        </div>
                      ) : expert.status === "completed" ? (
                        <div className="flex items-center">
                          <CheckCircle className="w-3 h-3 mr-1 text-emerald-400" />
                          <span className="text-emerald-400">已完成</span>
                        </div>
                      ) : expert.status === "idle" ? (
                        <div className="flex items-center">
                          <Clock className="w-3 h-3 mr-1 text-slate-400" />
                          <span className="text-slate-400">待命</span>
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <X className="w-3 h-3 mr-1 text-red-400" />
                          <span className="text-red-400">异常</span>
                        </div>
                      )}
                    </div>
                    
                    {/* 专家描述 */}
                    <div className="text-xs text-slate-500 leading-relaxed">
                      {expert.description}
                    </div>
                  </div>
                </motion.div>
            ))}
            </div>
          </div>
        </div>

        {/* 中间面板 - 对话核心 */}
        <div className="col-span-12 lg:col-span-4 bg-gradient-to-br from-slate-900/60 to-slate-800/60 backdrop-blur-sm p-4 flex flex-col">
          {/* 对话内容 - 专业级消息气泡 */}
          <div className="flex-1 overflow-y-auto space-y-4 mb-6">
            {messages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
              >
                {message.type === "ai" ? (
                  <div className="flex items-start space-x-3">
                    <div className="flex flex-col items-center space-y-1">
                      <div className={`w-10 h-10 rounded-full ${message.color || 'bg-gradient-to-br from-slate-600 to-cyan-500'} flex items-center justify-center text-white text-lg font-bold shadow-lg border-2 border-white/20`}>
                        {message.avatar}
                      </div>
                      <div className="text-xs text-slate-400 text-center max-w-[60px] leading-tight">
                        {message.sender.split(' - ')[0]}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-slate-400 mb-2 flex items-center">
                        <span className="font-medium text-slate-200">{message.sender}</span>
                        <span className="mx-2">·</span>
                        <span>{message.timestamp}</span>
                      </div>
                      <div className={`max-w-[85%] bg-slate-800/50 text-slate-100 border border-cyan-500/30 rounded-2xl px-4 py-3 shadow-lg`}>
                        <div className="text-sm leading-relaxed">{message.message}</div>
                        
                        {/* 气泡芯片 - 专业级交互 */}
                        {message.chips && (
                          <div className="flex flex-wrap gap-2 mt-3">
                            {message.chips.map((chip, i) => (
                              <button key={i} className="px-3 py-1.5 text-xs rounded-full bg-cyan-600/30 hover:bg-cyan-500/40 text-slate-300 border border-cyan-500/40 hover:border-cyan-400/50 transition-all duration-200">
                                {chip}
                              </button>
                            ))}
                          </div>
                        )}
                        
                        {/* 结构化内容 - 专业级数据展示 */}
                        {message.structured && (
                          <div className="mt-4 p-4 bg-slate-800/60 rounded-xl border border-cyan-500/30">
                            <div className="text-xs text-slate-400 mb-3 flex items-center">
                              <BarChart3 className="w-3 h-3 mr-1" />
                              方案对比分析
                            </div>
                            <div className="space-y-3">
                              {message.structured.data?.map((item: any, i: number) => (
                                <div key={i} className="flex justify-between items-center text-sm">
                                  <span className="text-slate-200">{item.name}</span>
                                  <span className="text-cyan-300 font-medium">{item.cost}</span>
                                </div>
                              ))}
                            </div>
                            <div className="flex space-x-2 mt-4">
                              <button className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded text-xs font-medium transition-colors">
                                选择方案A
                              </button>
                              <button className="px-3 py-1.5 bg-slate-700/50 hover:bg-cyan-600/30 text-slate-300 rounded text-xs transition-colors border border-cyan-500/30">
                                选择方案B
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className={`max-w-[85%] bg-gradient-to-br from-slate-700 to-slate-800 text-white rounded-2xl px-4 py-3 shadow-lg border border-cyan-500/20`}>
                    <div className="text-xs text-slate-400 mb-2 flex items-center">
                      <span className="font-medium">{message.sender}</span>
                      <span className="mx-2">·</span>
                      <span>{message.timestamp}</span>
                    </div>
                    <div className="text-sm leading-relaxed">{message.message}</div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* 输入区域 - 专业级智能输入 */}
          <div className="flex items-center space-x-3">
            <div className="flex-1 relative">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="描述您的企业需求或技术挑战..."
                className="w-full bg-slate-800/60 border border-cyan-500/40 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-400 focus:outline-none focus:border-cyan-400/80 focus:ring-2 focus:ring-cyan-400/40 transition-all duration-300 text-sm pr-12"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex space-x-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => handleFileUpload('document')} 
                  disabled={uploadingFile}
                  className="text-slate-400 hover:text-cyan-400 transition-colors p-1 rounded-md hover:bg-cyan-600/20" 
                  title="上传文档"
                >
                  {uploadingFile ? (
                    <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <FileText className="w-4 h-4" />
                  )}
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => handleFileUpload('image')} 
                  disabled={uploadingFile}
                  className="text-slate-400 hover:text-cyan-400 transition-colors p-1 rounded-md hover:bg-cyan-600/20" 
                  title="上传截图"
                >
                  {uploadingFile ? (
                    <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <Image className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>
            <Button 
              onClick={sendMessage} 
              className="bg-gradient-to-r from-slate-700 to-cyan-600 hover:from-slate-800 hover:to-cyan-700 text-white px-6 py-3 text-sm font-medium transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              发送
            </Button>
          </div>
        </div>

        {/* 右侧面板 - 动态推荐画布 */}
        <div className="col-span-12 lg:col-span-6 bg-gradient-to-br from-slate-900/30 to-slate-800/30 backdrop-blur-sm border-l border-slate-700/30 p-4 overflow-y-auto">
          {/* 面板标题 - 专业级数据展示 */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-slate-100 mb-2 flex items-center">
                <Sparkles className="w-5 h-5 mr-2 text-cyan-400" />
                智能推荐方案
            </h3>
              <p className="text-sm text-slate-400">基于您的需求实时匹配最优解决方案</p>
            </div>
            <div className="flex items-center space-x-3 flex-shrink-0">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-slate-400">实时更新</span>
              </div>
              <button className="p-2 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg border border-slate-700/50 transition-colors">
                <RefreshCw className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>

          {/* 数据洪流动画 */}
          <DataFlowAnimation />

          {/* 瀑布流推荐卡片 - 专业级个性化设计 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-2">
            {recommendations.slice(0, 4).map((item, index) => (
                <motion.div
                key={item.id} 
                initial={{ opacity: 0, scale: 0.95 }} 
                animate={{ opacity: 1, scale: 1 }} 
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group relative"
                >
                <div className={`relative bg-gradient-to-br from-slate-800/50 to-slate-700/50 backdrop-blur-sm rounded-xl p-4 border ${item.theme.border} ${item.theme.hover} transition-all duration-300 group-hover:shadow-xl group-hover:shadow-cyan-500/20 group-hover:scale-105`}>
                  {/* 顶部标签区域 - 专业级优先级显示 */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${item.theme.primary} text-white shadow-md`}>
                        {item.priority === 'high' ? '🔥 高优先级' : '⚡ 标准方案'}
                      </span>
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-slate-700/60 text-slate-300 backdrop-blur-sm border border-slate-600/50">
                        {item.category}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < Math.floor(item.rating) ? "text-yellow-400 fill-current" : "text-slate-600"}`} />
                          ))}
                      </div>
                      <span className="text-xs text-slate-400 ml-1">{item.rating}</span>
                    </div>
                        </div>

                  {/* 核心信息 - 专业级品牌展示 */}
                  <div className="flex items-start space-x-3 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.theme.primary} flex items-center justify-center text-white font-bold text-lg shadow-lg flex-shrink-0`}>
                      {item.subtitle.split(' ').map((n: string) => n[0]).join('')}
                      </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-base font-bold text-slate-100 group-hover:text-cyan-300 transition-colors duration-300 truncate">
                        {item.title}
                        </h4>
                      <p className="text-sm text-cyan-300 font-medium truncate">{item.subtitle}</p>
                      <p className="text-xs text-slate-400 truncate">{item.company}</p>
                    </div>
                    </div>

                  {/* 核心指标展示 - 专业级数据可视化 */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className={`text-center p-3 rounded-lg bg-gradient-to-br ${item.theme.glow} border ${item.theme.border}`}>
                      <div className="text-lg font-bold text-cyan-300">{item.roi}</div>
                      <div className="text-xs text-slate-400">投资回报率</div>
                    </div>
                    <div className={`text-center p-3 rounded-lg bg-gradient-to-br ${item.theme.glow} border ${item.theme.border}`}>
                      <div className="text-lg font-bold text-emerald-300">{item.cost}</div>
                      <div className="text-xs text-slate-400">年度成本</div>
                    </div>
                  </div>

                  {/* 功能标签 - 专业级技能展示 */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {item.skills.slice(0, 2).map((skill: string, i: number) => (
                        <span key={i} className={`px-2 py-1 rounded-md text-xs bg-gradient-to-r ${item.theme.glow} text-slate-300 border ${item.theme.border} backdrop-blur-sm`}>
                          {skill}
                        </span>
                      ))}
                      {item.skills.length > 2 && (
                        <span className="px-2 py-1 rounded-md text-xs bg-slate-700/50 text-slate-400 border border-slate-600/50">
                          +{item.skills.length - 2} 功能
                        </span>
                      )}
                    </div>
                  </div>

                  {/* 底部信息栏 - 专业级交互按钮 */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 text-xs text-slate-400 flex-1 min-w-0">
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        <span className="truncate">{item.implementation}</span>
                      </div>
                      <div className="flex items-center">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        <span className="text-cyan-300 font-medium">{item.matchRate}%</span>
                      </div>
                    </div>
                    <div className="flex space-x-2 flex-shrink-0">
                      {/* 喜欢按钮 */}
                      <button 
                        className={`p-2 rounded-lg text-xs transition-all duration-200 ${
                          interactionStates[item.id]?.liked 
                            ? 'bg-red-500/30 border-red-500/50 text-red-300' 
                            : 'bg-slate-700/50 border border-slate-600/50 text-slate-300 hover:bg-red-500/20 hover:border-red-500/30 hover:text-red-300'
                        }`}
                        title="收藏此方案"
                        onClick={() => handleInteraction(item.id, 'like')}
                      >
                        {interactionStates[item.id]?.liked ? <Heart className="w-4 h-4 fill-current" /> : <Heart className="w-4 h-4" />}
                        </button>
                      {/* 对比按钮 */}
                      <button 
                        className={`p-2 rounded-lg text-xs transition-all duration-200 ${
                          interactionStates[item.id]?.compared 
                            ? 'bg-cyan-500/30 border-cyan-500/50 text-cyan-300' 
                            : 'bg-slate-700/50 border border-slate-600/50 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/30 hover:text-cyan-300'
                        }`}
                        title="加入对比"
                        onClick={() => handleInteraction(item.id, 'compare')}
                      >
                        <Scale className="w-4 h-4" />
                        </button>
                      {/* 雇佣按钮 - 专业级主按钮 */}
                      <Button 
                        size="sm" 
                        className={`bg-gradient-to-r ${item.theme.secondary} hover:from-slate-800 hover:to-cyan-700 text-white px-4 py-2 text-xs font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg`}
                      >
                        立即部署
                        </Button>
                    </div>
                  </div>
                </div>
                
                {/* 项目简介 */}
                <ProjectDescription 
                  project={item}
                  isVisible={descriptionVisible === index}
                  onClose={() => setDescriptionVisible(null)}
                />
                
                {/* 个性化背景辉光效果 */}
                <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${item.theme.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-lg`} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Cmd+K 指令面板 */}
      <CommandPalette isOpen={isCommandPaletteOpen} onClose={() => setIsCommandPaletteOpen(false)} />
    </motion.div>
  );
}

