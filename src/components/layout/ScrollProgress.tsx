'use client';

import { useState, useEffect } from 'react';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = (force = false) => {
      const scrollTop =
        Math.max(
          0,
          window.scrollY ?? window.pageYOffset ?? document.documentElement.scrollTop ?? 0
        );
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;

      // Nếu nội dung ngắn hơn viewport -> coi như đã ở cuối
      if (docHeight <= 0) {
        setProgress(100);
        return;
      }

      let scrollProgress = (scrollTop / docHeight) * 100;
      scrollProgress = Math.max(0, Math.min(100, scrollProgress));

      // Force set khi gọi lần đầu (sau load/hydrate) để tránh smoothing giữ trạng thái cũ
      if (force) {
        setProgress(Number(scrollProgress.toFixed(2)));
        return;
      }

      setProgress(prev => {
        // Snap ngay lập tức khi ở đầu hoặc cuối để đảm bảo 0/100 chính xác
        if (scrollProgress === 0 || scrollProgress === 100) return scrollProgress;

        const diff = scrollProgress - prev;
        // Nếu rất gần thì gán thẳng để tránh drift
        if (Math.abs(diff) < 0.5) return Number(scrollProgress.toFixed(2));

        const ratio = Math.abs(diff) > 10 ? 0.35 : 0.6;
        const next = prev + diff * ratio;
        return Number(Math.max(0, Math.min(100, next)).toFixed(2));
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
    window.addEventListener('resize', throttledUpdate, { passive: true });

    // Update ngay lập tức khi load/hydrate (force) và lần nữa trong next RAF để đảm bảo layout ổn
    updateProgress(true);
    requestAnimationFrame(() => updateProgress(true));

    return () => {
      window.removeEventListener('scroll', throttledUpdate);
      window.removeEventListener('resize', throttledUpdate);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 z-50 transition-all duration-100 ease-out"
      style={{ width: `${progress}%` }}
    />
  );
}