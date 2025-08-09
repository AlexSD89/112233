# 智链平台设计系统

## 概述

智链平台设计系统提供两套视觉风格方案，基于 Cloudsway 简洁美学和智链品牌特色，营造专业、现代、有力的品牌形象。

### 设计风格选项

#### 选项1：Cloudsway 简洁科技风（当前应用）
- **设计理念**：简洁、克制、专业
- **参考案例**：Cloudsway AI Platform
- **特点**：紫青渐变、细边框、大量留白、清晰层次
- **适用场景**：首页、产品页、开发者文档

#### 选项2：智链蓝深色科技风（备选方案）
- **设计理念**：强烈、现代、有力
- **参考案例**：Untitled UI 强对比方案
- **特点**：蓝色主调、粗边框、高对比、动效丰富
- **适用场景**：营销页、活动页、品牌展示

## 1. 色彩系统

### 1.1 基础色彩

#### 选项1：Cloudsway 紫青科技风（当前应用）
```css
/* 主色调 - 智链紫青 */
--primary: hsl(262 83% 58%); /* #8B5CF6 */
--primary-foreground: hsl(210 40% 98%); /* #F8F9FC */

/* 渐变系统 */
--gradient-primary: linear-gradient(135deg, #8B5CF6 0%, #22D3EE 100%);
--gradient-secondary: linear-gradient(135deg, #A855F7 0%, #06B6D4 100%);
```

#### 选项2：智链蓝深色科技风（备选方案）
```css
/* 主色调 - 智链蓝 */
--primary: hsl(221.2 83.2% 53.3%); /* #3B82F6 */
--primary-foreground: hsl(210 40% 98%); /* #F8F9FC */

/* 渐变系统 */
--gradient-primary: linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%);
--gradient-secondary: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%);
```

#### 背景色系 - 深空主题
```css
--background: hsl(222.2 84% 4.9%); /* #0A1429 */
--foreground: hsl(210 40% 98%); /* #F8F9FC */
--card: hsl(222.2 84% 4.9%); /* #0A1429 */
--card-foreground: hsl(210 40% 98%); /* #F8F9FC */
```

#### 边框和分割线
```css
--border: hsl(217.2 32.6% 17.5%); /* #273349 */
--input: hsl(217.2 32.6% 17.5%); /* #273349 */
```

#### 次要色彩
```css
--secondary: hsl(217.2 32.6% 17.5%); /* #273349 */
--secondary-foreground: hsl(210 40% 98%); /* #F8F9FC */
--muted: hsl(217.2 32.6% 17.5%); /* #273349 */
--muted-foreground: hsl(210 40% 96.1%); /* #F5F5F6 */
```

### 1.2 渐变系统

#### 选项1：Cloudsway 紫青渐变（当前应用）
```css
/* 主渐变 - 紫青渐变 */
gradientPrimary: linear-gradient(135deg, #8B5CF6 0%, #22D3EE 100%);

/* 次渐变 - 紫青混合 */
gradientSecondary: linear-gradient(135deg, #A855F7 0%, #06B6D4 100%);

/* 强调渐变 - 青色渐变 */
gradientAccent: linear-gradient(135deg, #06B6D4 0%, #0891B2 100%);
```

#### 选项2：智链蓝渐变（备选方案）
```css
/* 主渐变 - 智链蓝渐变 */
gradientPrimary: linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%);

/* 次渐变 - 紫色渐变 */
gradientSecondary: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%);

/* 强调渐变 - 青色渐变 */
gradientAccent: linear-gradient(135deg, #06B6D4 0%, #0891B2 100%);
```

### 1.3 玻璃拟态效果
```css
--glass-bg: rgba(15, 23, 42, 0.9);
--glass-border: rgba(39, 51, 73, 0.5);
--glass-blur: blur(20px);
```

## 2. 字体系统

### 2.1 字体层级

#### 选项1：Cloudsway 简洁层级（当前应用）
```css
/* 主标题 (H1) - 品牌核心 */
font-family: system-ui, -apple-system, sans-serif;
font-size: 3rem (48px) / 4.5rem (72px) md;
font-weight: 900; /* font-black */
line-height: 1.1;
letter-spacing: -0.025em; /* tracking-tight */

/* 副标题 (H2) - 重要信息 */
font-size: 1.125rem (18px) / 1.25rem (20px) md;
font-weight: 500; /* font-medium */
line-height: 1.4;

/* 正文 (Body) - 描述文字 */
font-size: 1rem (16px);
font-weight: 400; /* font-normal */
line-height: 1.6;

/* 小字 (Small) - 辅助信息 */
font-size: 0.875rem (14px);
font-weight: 400; /* font-normal */
line-height: 1.5;
```

#### 选项2：智链蓝强对比层级（备选方案）
```css
/* 主标题 (H1) - 品牌核心 */
font-family: system-ui, -apple-system, sans-serif;
font-size: 3rem (48px) / 4.5rem (72px) md;
font-weight: 900; /* font-black */
line-height: 1.1;
letter-spacing: -0.025em; /* tracking-tight */

/* 副标题 (H2) - 重要信息 */
font-size: 1.25rem (20px) / 1.5rem (24px) md;
font-weight: 600; /* font-semibold */
line-height: 1.4;

/* 正文 (Body) - 描述文字 */
font-size: 1rem (16px) / 1.125rem (18px) md;
font-weight: 500; /* font-medium */
line-height: 1.6;

/* 小字 (Small) - 辅助信息 */
font-size: 0.875rem (14px);
font-weight: 400; /* font-normal */
line-height: 1.5;
```

### 2.2 字体权重应用

#### 超粗体 (font-black) - 关键数据
- 主标题：品牌名称
- 统计数据：数字展示
- 主要按钮：行动号召

#### 粗体 (font-bold) - 重要信息
- 卡片标题：功能特性
- 次要按钮：辅助操作
- 导航链接：重要页面

#### 半粗体 (font-semibold) - 强调信息
- 副标题：页面描述
- 导航栏：主要链接
- 标签文字：状态标识

#### 中等 (font-medium) - 普通强调
- 正文描述：功能说明
- 辅助链接：次要导航
- 卡片描述：特性介绍

## 3. 强对比应用规范

### 3.1 应用原则

#### 基础配色 - 智链平台系统
- **适用范围**：大部分UI元素、背景、边框、普通文字
- **设计目标**：保持品牌一致性，营造专业氛围
- **色彩选择**：智链蓝主色调 + 深空背景

#### 强对比配色 - Untitled UI 方案
- **适用范围**：关键数据、重要按钮、品牌标识
- **设计目标**：增强视觉冲击力，突出重要信息
- **色彩选择**：高饱和度色彩 + 强烈对比度

### 3.2 具体应用场景

#### 统计数据展示
```css
/* 数字 */
font-weight: 900; /* font-black */
font-size: 1.875rem; /* text-3xl */
color: hsl(210 40% 98%); /* text-foreground */

/* 标签 */
font-weight: 600; /* font-semibold */
font-size: 0.875rem; /* text-sm */
color: hsl(210 40% 96.1%); /* text-muted-foreground */
```

#### 主要行动按钮
```css
background: hsl(221.2 83.2% 53.3%); /* bg-primary */
color: hsl(210 40% 98%); /* text-primary-foreground */
font-weight: 900; /* font-black */
box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1); /* shadow-xl */
```

#### 品牌标题
```css
background: linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%);
background-clip: text;
color: transparent;
font-weight: 900; /* font-black */
letter-spacing: -0.025em; /* tracking-tight */
```

### 3.3 对比度标准

#### WCAG 2.1 AA 标准
- **正常文字**：对比度 ≥ 4.5:1
- **大号文字**：对比度 ≥ 3:1
- **UI组件**：对比度 ≥ 3:1

#### 智链平台增强标准
- **关键数据**：对比度 ≥ 7:1
- **主要按钮**：对比度 ≥ 6:1
- **品牌标识**：对比度 ≥ 8:1

## 4. 组件设计规范

### 4.1 卡片组件

#### 选项1：Cloudsway 简洁卡片（当前应用）
```css
/* 基础卡片 */
background: hsl(222.2 84% 4.9% / 0.9); /* bg-card/90 */
border: 1px solid hsl(217.2 32.6% 17.5% / 0.3); /* border border-border/30 */
backdrop-filter: blur(20px);
border-radius: 0.75rem; /* rounded-xl */
box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1); /* shadow-lg */
```

```css
/* 悬停状态 */
background: hsl(222.2 84% 4.9% / 0.95); /* bg-card/95 */
border-color: hsl(262 83% 58% / 0.4); /* border-violet-400/40 */
box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.15); /* shadow-xl */
transform: translateY(-2px);
```

#### 选项2：智链蓝强对比卡片（备选方案）
```css
/* 基础卡片 */
background: hsl(222.2 84% 4.9% / 0.9); /* bg-card/90 */
border: 2px solid hsl(217.2 32.6% 17.5% / 0.4); /* border-2 border-border/40 */
backdrop-filter: blur(20px);
border-radius: 0.75rem; /* rounded-xl */
box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1); /* shadow-xl */
```

```css
/* 悬停状态 */
background: hsl(222.2 84% 4.9% / 0.95); /* bg-card/95 */
border-color: hsl(221.2 83.2% 53.3% / 0.3); /* border-primary/30 */
box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25); /* shadow-2xl */
transform: translateY(-5px);
```

### 4.2 按钮组件

#### 选项1：Cloudsway 简洁按钮（当前应用）
```css
/* 主要按钮 */
background: hsl(262 83% 58%); /* bg-violet-600 */
color: hsl(210 40% 98%); /* text-white */
font-weight: 700; /* font-bold */
padding: 1rem 2rem; /* px-8 py-4 */
border-radius: 0.75rem; /* rounded-xl */
box-shadow: 0 20px 40px -12px rgba(139, 92, 246, 0.35); /* shadow-violet */
```

```css
/* 次要按钮 */
background: transparent;
color: hsl(210 40% 98%); /* text-foreground */
border: 1px solid hsl(217.2 32.6% 17.5% / 0.6); /* border border-border/60 */
font-weight: 500; /* font-medium */
```

#### 选项2：智链蓝强对比按钮（备选方案）
```css
/* 主要按钮 */
background: hsl(221.2 83.2% 53.3%); /* bg-primary */
color: hsl(210 40% 98%); /* text-primary-foreground */
font-weight: 900; /* font-black */
padding: 1rem 2rem; /* px-8 py-4 */
border-radius: 0.75rem; /* rounded-xl */
box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1); /* shadow-xl */
```

```css
/* 次要按钮 */
background: transparent;
color: hsl(210 40% 98%); /* text-foreground */
border: 2px solid hsl(217.2 32.6% 17.5%); /* border-2 border-border */
font-weight: 700; /* font-bold */
```

### 4.3 导航组件

#### 导航栏
```css
background: hsl(222.2 84% 4.9% / 0.95); /* bg-background/95 */
border-bottom: 1px solid hsl(217.2 32.6% 17.5% / 0.5); /* border-b border-border/50 */
backdrop-filter: blur(20px);
```

#### 导航链接
```css
color: hsl(210 40% 96.1%); /* text-muted-foreground */
font-weight: 500; /* font-medium */
transition: color 0.3s ease;
```

## 5. 布局和背景效果

### 5.1 容器布局

#### 选项1：Cloudsway 简洁布局（当前应用）
```css
/* 主容器 */
max-width: 5xl; /* 更紧凑聚焦 */
padding: 1.5rem 2rem; /* px-6 sm:px-8 py-12 sm:py-16 */

/* 对话框容器 */
max-width: xl; /* 更紧凑精致 */
```

#### 选项2：智链蓝宽屏布局（备选方案）
```css
/* 主容器 */
max-width: 7xl; /* 更宽屏展示 */
padding: 2rem; /* px-8 py-16 */

/* 对话框容器 */
max-width: 2xl; /* 更宽内容区 */
```

### 5.2 背景效果

#### 选项1：Cloudsway 波纹网格（当前应用）
```css
/* 波纹网格背景 */
WaveGrid {
  color: #8B5CF6;
  opacity: 0.15;
  speed: 0.015;
  gridSize: 45;
}

/* 渐变背景 */
background: linear-gradient(135deg, 
  rgba(139, 92, 246, 0.08) 0%, 
  rgba(34, 211, 238, 0.08) 100%
);
```

#### 选项2：智链蓝粒子闪烁（备选方案）
```css
/* 粒子闪烁背景 */
FlickeringGrid {
  color: hsl(221.2 83.2% 53.3%);
  maxOpacity: 0.12;
  flickerChance: 0.05;
}

/* 渐变背景 */
background: linear-gradient(135deg, 
  rgba(59, 130, 246, 0.1) 0%, 
  rgba(29, 78, 216, 0.1) 100%
);
```

## 6. 动画和交互

### 6.1 微交互

#### 选项1：Cloudsway 简洁动效（当前应用）
```css
transition: all 0.3s ease;
transform: translateY(-2px);
box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.15);
```

#### 选项2：智链蓝强烈动效（备选方案）
```css
transition: all 0.3s ease;
transform: translateY(-5px);
box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);
```

#### 点击反馈
```css
transform: scale(0.98);
transition: transform 0.1s ease;
```

### 5.2 页面动画

#### 入场动画
```css
animation: fadeInUp 0.8s ease-out;
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

#### 背景动画
```css
/* FlickeringGrid 粒子辉光效果 */
color: hsl(221.2 83.2% 53.3%);
maxOpacity: 0.12;
flickerChance: 0.05;
```

## 6. 响应式设计

### 6.1 断点系统
```css
/* 移动端 */
@media (max-width: 768px) {
  /* 移动端样式 */
}

/* 平板端 */
@media (min-width: 769px) and (max-width: 1024px) {
  /* 平板端样式 */
}

/* 桌面端 */
@media (min-width: 1025px) {
  /* 桌面端样式 */
}
```

### 6.2 字体缩放
```css
/* 移动端字体 */
h1 { font-size: 2.5rem; } /* 40px */
h2 { font-size: 1.125rem; } /* 18px */
body { font-size: 0.875rem; } /* 14px */

/* 桌面端字体 */
h1 { font-size: 4.5rem; } /* 72px */
h2 { font-size: 1.5rem; } /* 24px */
body { font-size: 1.125rem; } /* 18px */
```

## 7. 无障碍设计

### 7.1 键盘导航
- 所有交互元素支持键盘导航
- 焦点状态有明显的视觉反馈
- Tab 顺序符合逻辑流程

### 7.2 屏幕阅读器
- 语义化 HTML 结构
- 适当的 ARIA 标签
- 替代文本描述

### 7.3 色彩对比
- 符合 WCAG 2.1 AA 标准
- 支持高对比度模式
- 不依赖颜色传达信息

## 8. 设计令牌 (Design Tokens)

### 8.1 色彩令牌
```css
:root {
  /* 主色调 */
  --zhilink-blue: hsl(221.2 83.2% 53.3%);
  --zhilink-blue-dark: hsl(221.2 83.2% 43.3%);
  
  /* 背景色 */
  --zhilink-bg: hsl(222.2 84% 4.9%);
  --zhilink-bg-light: hsl(222.2 84% 6.9%);
  
  /* 文字色 */
  --zhilink-text: hsl(210 40% 98%);
  --zhilink-text-muted: hsl(210 40% 96.1%);
}
```

### 8.2 间距令牌
```css
:root {
  --spacing-xs: 0.25rem; /* 4px */
  --spacing-sm: 0.5rem;  /* 8px */
  --spacing-md: 1rem;    /* 16px */
  --spacing-lg: 1.5rem;  /* 24px */
  --spacing-xl: 2rem;    /* 32px */
  --spacing-2xl: 3rem;   /* 48px */
}
```

### 8.3 圆角令牌
```css
:root {
  --radius-sm: 0.25rem;  /* 4px */
  --radius-md: 0.5rem;   /* 8px */
  --radius-lg: 0.75rem;  /* 12px */
  --radius-xl: 1rem;     /* 16px */
}
```

## 9. 风格切换指南

### 9.1 当前应用风格（选项1：Cloudsway 简洁科技风）
- **主色调**：紫青渐变 `from-violet-500 via-violet-400 to-cyan-400`
- **按钮**：`bg-violet-600 hover:bg-violet-500`
- **边框**：细边框 `border border-border/30`
- **背景**：波纹网格 + 紫青渐变
- **字体**：中等字重，简洁层级

### 9.2 备选风格（选项2：智链蓝深色科技风）
- **主色调**：蓝色渐变 `from-blue-400 via-purple-500 to-cyan-400`
- **按钮**：`bg-primary hover:bg-primary/90`
- **边框**：粗边框 `border-2 border-border/40`
- **背景**：粒子闪烁 + 蓝色渐变
- **字体**：粗体字重，强对比层级

### 9.3 快速切换方法
```tsx
// 在 page.tsx 中切换风格
const useCloudswayStyle = true; // 或 false

// 主标题渐变
const titleGradient = useCloudswayStyle 
  ? "from-violet-500 via-violet-400 to-cyan-400"
  : "from-blue-400 via-purple-500 to-cyan-400";

// 按钮样式
const buttonStyle = useCloudswayStyle
  ? "bg-violet-600 hover:bg-violet-500"
  : "bg-primary hover:bg-primary/90";
```

## 10. 实施指南

### 10.1 开发规范
1. 优先使用设计令牌
2. 遵循组件化开发
3. 保持代码一致性
4. 定期设计评审

### 10.2 维护原则
1. 版本控制设计变更
2. 文档同步更新
3. 团队设计培训
4. 用户反馈收集

---

*本设计系统文档将随着产品发展持续更新，确保设计的一致性和专业性。* 