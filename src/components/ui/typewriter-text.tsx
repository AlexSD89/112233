"use client";

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface TypewriterTextProps {
  text: string;
  className?: string;
  speed?: number;
  cursorColor?: string;
}

export function TypewriterText({ 
  text, 
  className = "", 
  speed = 150,
  cursorColor = 'hsl(221.2 83.2% 53.3%)'
}: TypewriterTextProps) {
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const currentIndexRef = useRef(0);

  // 打字效果
  useEffect(() => {
    if (!text) return;

    // 清理之前的定时器
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // 重置状态
    setDisplayText('');
    currentIndexRef.current = 0;
    setIsTyping(true);

    const typeNextChar = () => {
      if (currentIndexRef.current < text.length) {
        const nextChar = text[currentIndexRef.current];
        setDisplayText(prev => prev + nextChar);
        currentIndexRef.current += 1;
        
        // 计算下一个字符的延迟
        let delay = speed;
        if (nextChar === ' ') delay = speed * 0.3;
        else if (nextChar === '.' || nextChar === '!' || nextChar === '?') delay = speed * 2;
        else if (nextChar === ',' || nextChar === ';' || nextChar === ':') delay = speed * 1.5;
        else delay = speed + Math.random() * 50; // 添加一些随机性

        timeoutRef.current = setTimeout(typeNextChar, delay);
      } else {
        setIsTyping(false);
      }
    };

    // 开始打字
    timeoutRef.current = setTimeout(typeNextChar, 500);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [text, speed]);

  return (
    <div className={className}>
      <span className="relative">
        {displayText}
        {isTyping && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ 
              duration: 0.8, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="inline-block w-0.5 h-5 ml-1"
            style={{ backgroundColor: cursorColor }}
          />
        )}
      </span>
    </div>
  );
}