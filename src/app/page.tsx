// Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
// SPDX-License-Identifier: MIT

"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, 
  Sparkles, 
  TrendingUp, 
  Users, 
  Target, 
  Clock, 
  CheckCircle, 
  ArrowLeft, 
  MessageCircle,
  Zap,
  Shield,
  Globe,
  BarChart3,
  Lightbulb,
  Rocket
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { FlickeringGrid } from "~/components/magicui/flickering-grid";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { TypewriterText } from "~/components/ui/typewriter-text";
import { WaveGrid } from "~/components/ui/wave-grid";
import { ZhilinkLogo } from "~/components/zhilink-logo";
import { env } from "~/env";

// 智链平台配色系统 - 现代灰色科技风
const COLORS = {
  // Slate 灰色主色调 - 现代优雅
  primary: '#22d3ee', // 青色主色调
  primaryForeground: '#0f172a',
  secondary: '#334155', // Slate-700
  secondaryForeground: '#f1f5f9',
  
  // 深空背景色系 - 基于 Slate 深色系
  background: '#05080e', // 极深蓝黑
  foreground: '#f1f5f9', // 高对比度浅色
  muted: '#1e293b', // Slate-800
  mutedForeground: '#94a3b8', // Slate-400
  
  // 卡片和边框 - 现代灰色科技风
  card: '#0f172a', // Slate-900
  cardForeground: '#f1f5f9',
  border: 'rgba(100, 116, 139, 0.3)', // Slate 半透明
  input: 'rgba(100, 116, 139, 0.2)',
  
  // 强调色 - 青色系
  accent: '#22d3ee', // 青色强调
  accentForeground: '#0f172a',
  
  // 状态色
  destructive: '#f87171',
  destructiveForeground: '#f1f5f9',
  ring: '#22d3ee', // 青色聚焦环
  
  // 现代灰色渐变系统
  gradientPrimary: 'linear-gradient(135deg, #22d3ee 0%, #06b6d4 100%)', // 青色渐变
  gradientSecondary: 'linear-gradient(135deg, #334155 0%, #1e293b 100%)', // Slate 渐变
  gradientAccent: 'linear-gradient(135deg, #22d3ee 0%, #3b82f6 100%)', // 青蓝渐变
  
  // 现代灰色玻璃拟态效果
  glassBg: 'rgba(15, 23, 42, 0.8)', // Slate-900 半透明
  glassBorder: 'rgba(34, 211, 238, 0.3)', // 青色半透明边框
  glassBlur: 'blur(20px)'
};

// 加载动画组件 - 使用 shadcn/ui 风格
function LoadingAnimation({ progress = 0 }: { progress?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
    >
      <Card className="w-96 p-8 text-center border-0 shadow-2xl bg-card/80 backdrop-blur-md">
        <CardContent className="p-0">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full mx-auto mb-6"
          />
          <h3 className="text-xl font-semibold text-foreground mb-2">
            正在准备AI专家团队...
          </h3>
          <p className="text-muted-foreground text-sm mb-6">
            请稍候，我们正在为您配置最适合的AI顾问
          </p>
          
          {/* 进度条 */}
          <div className="w-full bg-muted rounded-full h-2 mb-4">
            <motion.div
              className="bg-primary h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          
          {/* 进度文字 */}
          <p className="text-xs text-muted-foreground">
            {progress}% 完成
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// 特性卡片组件 - 使用 shadcn/ui Card 组件
function FeatureCard({ 
  icon: Icon, 
  title, 
  description, 
  gradient, 
  delay 
}: {
  icon: any;
  title: string;
  description: string;
  gradient: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -5 }}
    >
      <Card className="h-full border border-border/30 shadow-lg hover:shadow-xl transition-all duration-300 bg-card/90 backdrop-blur-sm hover:bg-card/95 hover:border-violet-400/40">
        <CardHeader className="pb-4">
          <div className="flex items-center space-x-3">
            <div 
              className="p-3 rounded-xl shadow-xl"
              style={{ background: gradient }}
            >
              <Icon className="w-6 h-6 text-white" />
            </div>
            <CardTitle className="text-lg text-foreground font-bold">{title}</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-muted-foreground font-medium">
            {description}
          </CardDescription>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// 统计数字组件
function StatCard({ number, label, icon: Icon }: { number: string; label: string; icon: any }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="text-center p-6 rounded-xl bg-card/90 backdrop-blur-sm border border-border/30 hover:border-violet-400/40 transition-all duration-300 hover:bg-card/95"
    >
      <div className="flex justify-center mb-3">
        <Icon className="w-8 h-8 text-violet-400" />
      </div>
      <div className="text-3xl font-black text-foreground mb-1">{number}</div>
      <div className="text-sm text-muted-foreground font-medium">{label}</div>
    </motion.div>
  );
}

// 欢迎幕布组件 - 基于 shadcn/ui 设计理念
function WelcomeCurtain({ onStartConsultation }: { onStartConsultation: () => void }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const questions = [
    "如何用AI构建智能销售漏斗？",
    "AI如何预测客户购买意向？",
    "智能CRM如何减少客户流失？",
    "如何用AI进行精准客户画像？",
    "AI销售助手如何实现24/7服务？",
    "如何用AI发现隐藏销售机会？",
    "智能推荐如何提供个性化服务？",
    "AI如何制定精准销售策略？",
    "如何用AI进行竞品分析？",
    "AI如何提升销售团队效率？"
  ];

  const features = [
    {
      icon: Users,
      title: "AI专家团队",
      description: "专业的AI顾问团队，为您提供定制化解决方案",
      gradient: COLORS.gradientPrimary
    },
    {
      icon: Target,
      title: "智能推荐",
      description: "基于您的需求，智能匹配最适合的AI工具",
      gradient: COLORS.gradientSecondary
    },
    {
      icon: TrendingUp,
      title: "ROI优化",
      description: "确保您的AI投资获得最大回报",
      gradient: COLORS.gradientAccent
    }
  ];

  const stats = [
    { number: "500+", label: "AI专家", icon: Users },
    { number: "1000+", label: "成功案例", icon: CheckCircle },
    { number: "98%", label: "客户满意度", icon: Sparkles },
    { number: "24/7", label: "在线支持", icon: Clock }
  ];

  // 随机选择问题 - 每次刷新页面随机显示
  useEffect(() => {
    // 页面加载时随机选择一个问题
    const randomIndex = Math.floor(Math.random() * questions.length);
    setCurrentQuestion(randomIndex);
    
    // 每8秒随机选择下一个问题
    const interval = setInterval(() => {
      const nextRandomIndex = Math.floor(Math.random() * questions.length);
      setCurrentQuestion(nextRandomIndex);
    }, 8000);
    
    return () => clearInterval(interval);
  }, [questions.length]);

  // 处理提交
  const handleSubmit = () => {
    if (!inputValue.trim() || isSubmitting) return;
    setIsSubmitting(true);
    
    // 模拟处理延迟
    setTimeout(() => {
      setIsSubmitting(false);
      setInputValue('');
      onStartConsultation();
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      className="min-h-screen bg-background relative overflow-hidden"
    >
      {/* 背景效果 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/8 via-secondary/10 to-cyan-500/8"></div>
        <FlickeringGrid
          id="zhilink-hero-bg"
          className="absolute inset-0 z-0 [mask-image:radial-gradient(800px_circle_at_center,white,transparent)]"
          squareSize={6}
          gridGap={8}
          color="hsl(262 83% 58%)"
          maxOpacity={0.12}
          flickerChance={0.05}
        />
        <WaveGrid
          className="absolute inset-0 z-1 [mask-image:radial-gradient(1000px_circle_at_center,white,transparent)]"
          color="#8B5CF6"
          opacity={0.15}
          speed={0.015}
          gridSize={45}
        />
      </div>

      {/* 顶部导航栏 */}
      <header className="relative z-10 flex h-16 w-full items-center justify-between px-4 sm:px-8 border-b border-border/50 bg-background/95 backdrop-blur-md">
        <ZhilinkLogo size="md" showText={true} />
        <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold">
          <Link href="/product" className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium">
            智链市场
          </Link>
          <Link href="/supplier" className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium">
            成为AI供应商
          </Link>
          <Link href="/partner" className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium">
            成为分销伙伴
          </Link>
        </nav>
        <div className="flex items-center space-x-2 sm:space-x-4">
          <Link href="/login" className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium text-sm">
            登录
          </Link>
          <Button size="sm" className="bg-violet-600 hover:bg-violet-500 text-white shadow-lg font-semibold text-sm px-3 sm:px-4">
            注册
          </Button>
        </div>
      </header>

      {/* 主要内容区域 */}
      <main className="relative z-10 px-6 sm:px-8 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto">
          {/* 主标题区域 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-12 sm:mb-16"
          >
            <Badge variant="secondary" className="mb-6 bg-violet-500/10 border-violet-400/30 text-violet-300">
              <Sparkles className="w-4 h-4 mr-2 text-violet-400" />
              AI驱动的企业解决方案
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tight">
              <span className="bg-gradient-to-r from-violet-500 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                智链平台
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground mb-4 max-w-3xl mx-auto font-medium">
              为您的企业配置AI劳动力，实现数字化转型
            </p>
            
            <p className="text-base text-muted-foreground max-w-2xl mx-auto font-normal">
              专业的AI解决方案推荐平台，帮助企业主找到最适合的AI工具和服务
            </p>
          </motion.div>

          {/* 交互式输入对话框 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mb-12 sm:mb-16"
          >
            <div className="max-w-xl mx-auto relative">
              {/* 外边框光效 */}
              <div className="absolute inset-0 bg-gradient-to-r from-violet-500/20 via-violet-400/20 to-cyan-500/20 rounded-2xl blur-xl"></div>
              
              {/* 主容器 - 可点击跳转 */}
              <div 
                className="relative bg-gradient-to-br from-gray-900/90 via-gray-800/90 to-gray-900/90 border border-gray-600/50 rounded-2xl shadow-2xl backdrop-blur-sm overflow-hidden cursor-pointer hover:border-violet-400/50 hover:shadow-violet-500/20 transition-all duration-300 active:scale-95 touch-manipulation"
                onClick={onStartConsultation}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                style={{ minHeight: '44px' }} // 确保触摸区域足够大
              >
                {/* 顶部装饰条 */}
                <div className="h-1 bg-gradient-to-r from-violet-500 via-violet-400 to-cyan-500"></div>
                
                {/* 内容区域 */}
                <div className="p-8 relative" style={{ minHeight: '200px' }}>
                  {/* 左上角状态指示器 */}
                  <div className="absolute top-4 left-4 flex space-x-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                  
                  {/* 右上角英文标识 */}
                  <div className="absolute top-4 right-4">
                    <span className="text-xs text-gray-400 font-mono">zhilink-terminal</span>
                  </div>
                  
                  {/* 动态打字效果 */}
                  <motion.div
                    key={currentQuestion}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="text-left font-mono"
                  >
                    <div className="flex items-center space-x-2">
                      <span className="text-green-400">$</span>
                      <span className="text-violet-400">智链AI</span>
                      <span className="text-gray-400">{'>'}</span>
                      <TypewriterText 
                        text={questions[currentQuestion] || ""}
                        className="text-lg text-gray-100 font-medium leading-relaxed"
                        speed={80}
                        cursorColor="hsl(262 83% 58%)"
                      />
                    </div>
                  </motion.div>
                  

                  
                  {/* 底部装饰 */}
                  <div className="mt-6 flex justify-center">
                    <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-gray-500 to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 行动按钮 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex items-center justify-center space-x-4 sm:space-x-6 mb-16 sm:mb-20"
          >
            <Button
              onClick={onStartConsultation}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              size="lg"
              className="bg-violet-600 hover:bg-violet-500 text-white px-6 sm:px-8 py-3 sm:py-4 text-base font-bold rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_20px_40px_-12px_rgba(124,58,237,0.35)] hover:shadow-[0_25px_50px_-12px_rgba(124,58,237,0.45)] border-0 touch-manipulation min-h-[44px]"
            >
              <motion.div
                animate={{ x: isHovering ? 5 : 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center space-x-2"
              >
                <span>开始AI咨询之旅</span>
                <ChevronRight className="w-5 h-5" />
              </motion.div>
            </Button>
          </motion.div>

          {/* 统计数据 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-16 sm:mb-20"
          >
            {stats.map((stat, index) => (
              <StatCard
                key={index}
                number={stat.number}
                label={stat.label}
                icon={stat.icon}
              />
            ))}
          </motion.div>

          {/* 特性展示 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
          >
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                gradient={feature.gradient}
                delay={1.4 + index * 0.1}
              />
            ))}
          </motion.div>

          {/* 额外特性展示 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.6 }}
            className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {[
              { icon: Zap, title: "快速部署", desc: "分钟级AI工具部署" },
              { icon: Shield, title: "安全可靠", desc: "企业级安全保障" },
              { icon: Globe, title: "全球服务", desc: "24/7全球技术支持" },
              { icon: BarChart3, title: "数据分析", desc: "深度业务洞察" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.8 + index * 0.1 }}
                className="text-center p-6 rounded-xl bg-card/80 backdrop-blur-sm border border-border/30 hover:border-violet-400/40 transition-all duration-300"
              >
                <item.icon className="w-8 h-8 text-violet-400 mx-auto mb-3" />
                <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>
    </motion.div>
  );
}

// 主页面组件
export default function HomePage() {
  const [currentStage, setCurrentStage] = useState<'welcome' | 'loading'>('welcome');
  const [loadingProgress, setLoadingProgress] = useState(0);
  const router = useRouter();

  const handleStartConsultation = () => {
    console.log('开始咨询之旅被点击');
    setCurrentStage('loading');
    
    // 添加触觉反馈（如果支持）
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
    
    // 模拟加载进度
    const progressInterval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);
    
    // 模拟预加载过程
    setTimeout(() => {
      setLoadingProgress(100);
      setTimeout(() => {
        console.log('跳转到聊天页面');
        try {
          router.push('/chat');
        } catch (error) {
          console.error('路由跳转失败:', error);
          // 备用方案：直接跳转
          window.location.href = '/chat';
        }
      }, 500);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {currentStage === 'welcome' ? (
          <motion.div
            key="welcome"
            initial={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <WelcomeCurtain onStartConsultation={handleStartConsultation} />
          </motion.div>
        ) : (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <LoadingAnimation progress={loadingProgress} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
