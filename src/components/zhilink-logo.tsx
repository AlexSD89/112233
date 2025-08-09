import React from 'react';

interface ZhilinkLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export function ZhilinkLogo({ size = 'md', showText = true, className = '' }: ZhilinkLogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  };

  if (!showText) {
    return (
      <div className={`flex items-center ${className}`}>
        <svg className={sizeClasses[size]} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="iconGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor: '#3B82F6', stopOpacity: 1}} />
              <stop offset="50%" style={{stopColor: '#8B5CF6', stopOpacity: 1}} />
              <stop offset="100%" style={{stopColor: '#3B82F6', stopOpacity: 1}} />
            </linearGradient>
          </defs>
          
          {/* 主圆环 */}
          <circle cx="20" cy="20" r="15" stroke="url(#iconGradient)" strokeWidth="2" fill="none" opacity="0.8"/>
          
          {/* 内部连接点 */}
          <circle cx="20" cy="15" r="1.5" fill="url(#iconGradient)"/>
          <circle cx="20" cy="25" r="1.5" fill="url(#iconGradient)"/>
          <circle cx="15" cy="20" r="1.5" fill="url(#iconGradient)"/>
          <circle cx="25" cy="20" r="1.5" fill="url(#iconGradient)"/>
          
          {/* 中心核心 */}
          <circle cx="20" cy="20" r="4" fill="url(#iconGradient)" opacity="0.9"/>
          
          {/* 外圈粒子 */}
          <circle cx="20" cy="8" r="0.8" fill="url(#iconGradient)" opacity="0.7"/>
          <circle cx="20" cy="32" r="0.8" fill="url(#iconGradient)" opacity="0.7"/>
          <circle cx="8" cy="20" r="0.8" fill="url(#iconGradient)" opacity="0.7"/>
          <circle cx="32" cy="20" r="0.8" fill="url(#iconGradient)" opacity="0.7"/>
        </svg>
      </div>
    );
  }

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <svg className={sizeClasses[size]} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="iconGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: '#3B82F6', stopOpacity: 1}} />
            <stop offset="50%" style={{stopColor: '#8B5CF6', stopOpacity: 1}} />
            <stop offset="100%" style={{stopColor: '#3B82F6', stopOpacity: 1}} />
          </linearGradient>
        </defs>
        
        {/* 主圆环 */}
        <circle cx="20" cy="20" r="15" stroke="url(#iconGradient)" strokeWidth="2" fill="none" opacity="0.8"/>
        
        {/* 内部连接点 */}
        <circle cx="20" cy="15" r="1.5" fill="url(#iconGradient)"/>
        <circle cx="20" cy="25" r="1.5" fill="url(#iconGradient)"/>
        <circle cx="15" cy="20" r="1.5" fill="url(#iconGradient)"/>
        <circle cx="25" cy="20" r="1.5" fill="url(#iconGradient)"/>
        
        {/* 中心核心 */}
        <circle cx="20" cy="20" r="4" fill="url(#iconGradient)" opacity="0.9"/>
        
        {/* 外圈粒子 */}
        <circle cx="20" cy="8" r="0.8" fill="url(#iconGradient)" opacity="0.7"/>
        <circle cx="20" cy="32" r="0.8" fill="url(#iconGradient)" opacity="0.7"/>
        <circle cx="8" cy="20" r="0.8" fill="url(#iconGradient)" opacity="0.7"/>
        <circle cx="32" cy="20" r="0.8" fill="url(#iconGradient)" opacity="0.7"/>
      </svg>
      
      <div className="flex flex-col">
        <span className={`font-semibold text-white ${textSizeClasses[size]}`}>智链</span>
        <span className={`text-gray-400 ${size === 'sm' ? 'text-xs' : 'text-sm'}`}>Zhilink</span>
      </div>
    </div>
  );
} 