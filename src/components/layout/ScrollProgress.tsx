'use client';

import { useState, useEffect } from 'react';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;

      // 🎯 THÊM VALIDATION: Đảm bảo không vượt quá 100%
      const scrollProgress = Math.min(100, (scrollTop / docHeight) * 100);

      // 🎯 THÊM SMOOTHING: Tránh jumpy progress
      setProgress(prev => {
        const diff = scrollProgress - prev;
        // Smooth transition nếu thay đổi lớn
        if (Math.abs(diff) > 5) {
          return prev + (diff * 0.3);
        }
        return scrollProgress;
      });
    };

    // 🎯 THÊM THROTTLING: Giảm tần suất update
    let ticking = false;
    const throttledUpdate = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateProgress();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', throttledUpdate, { passive: true });

    // 🎯 UPDATE KHI LOAD: Đảm bảo progress chính xác khi refresh
    updateProgress();

    return () => window.removeEventListener('scroll', throttledUpdate);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 z-50 transition-all duration-100 ease-out"
      style={{ width: `${progress}%` }}
    />
  );
}