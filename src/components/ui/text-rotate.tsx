
'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

const words = ["Checkmate!", "Win!", "Play!", "Compete!"];

interface TextRotateProps {
    className?: string;
}

const TextRotate: React.FC<TextRotateProps> = ({ className }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((state) => {
        if (state >= words.length - 1) return 0;
        return state + 1;
      });
    }, 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative flex h-20 w-full items-center justify-start py-4">
        <AnimatePresence mode="wait">
            <motion.div
            className={cn("absolute cursor-pointer text-white", className)}
            key={index}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ ease: 'easeInOut', duration: 0.5 }}
            >
            {words[index]}
            </motion.div>
        </AnimatePresence>
    </div>
  );
};

export default TextRotate;
