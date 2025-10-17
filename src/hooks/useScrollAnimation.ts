// hooks/useScrollAnimation.ts
'use client';

import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

export const useScrollAnimation = () => {
  const ref = useRef(null);
  const [hasBeenInView, setHasBeenInView] = useState(false);

  // 🎯 SỬA THÀNH rootMargin DƯƠNG để khớp với Header
  const isInView = useInView(ref, {
    once: false,
    margin: '-10% 0px 70% 0px', // 🎯 GIỮ NGUYÊN - khớp với Header
  });

  // 🎯 THÊM LẠI persistent state
  useEffect(() => {
    if (isInView && !hasBeenInView) {
      setHasBeenInView(true);
    }
  }, [isInView, hasBeenInView]);

  const shouldAnimate = isInView || hasBeenInView;

  return {
    ref,
    shouldAnimate,
  };
};
