'use client';

import { useEffect } from 'react';

export default function VideoModal({ src, open, onClose }: { src: string; open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={onClose}>
      <div className="bg-black rounded-lg overflow-hidden w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="relative pt-[56.25%]">{/* 16:9 aspect */}
          <video
            src={src}
            className="absolute inset-0 w-full h-full object-cover"
            controls
            autoPlay
          />
        </div>
        <div className="p-3 flex justify-end">
          <button onClick={onClose} className="px-3 py-1 bg-white rounded-md text-sm">Close</button>
        </div>
      </div>
    </div>
  );
}
