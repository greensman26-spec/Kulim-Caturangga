
'use client';

import { motion } from 'framer-motion';
import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface RotatingButtonProps {
  href: string;
  bgColor?: string;
  textColor: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const RotatingButton: React.FC<RotatingButtonProps> = ({
  href,
  bgColor,
  textColor,
  icon,
  children,
  className,
}) => {
  return (
    <Link href={href} passHref>
      <motion.div
        className={cn("rounded-full px-4 py-2 font-semibold cursor-pointer", className)}
        style={{
          backgroundColor: bgColor,
          color: textColor,
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="flex items-center justify-center gap-2 text-sm font-baskerville">
          {icon}
          {children}
        </span>
      </motion.div>
    </Link>
  );
};

export default RotatingButton;
