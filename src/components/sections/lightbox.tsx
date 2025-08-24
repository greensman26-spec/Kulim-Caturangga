
'use client';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Image from 'next/image';

interface LightboxProps {
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({
  images,
  currentIndex,
  onClose,
  onNext,
  onPrevious,
}) => {
  if (currentIndex < 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90"
        onClick={onClose}
      >
        {/* Close Button */}
        <button
          className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-[101] bg-black/50 rounded-full p-2"
          onClick={onClose}
          aria-label="Close lightbox"
        >
          <X size={32} />
        </button>

        {/* Previous Button */}
        <button
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-[101] bg-black/50 rounded-full p-2"
          onClick={(e) => {
            e.stopPropagation();
            onPrevious();
          }}
          aria-label="Previous image"
        >
          <ChevronLeft size={32} />
        </button>

        {/* Next Button */}
        <button
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-[101] bg-black/50 rounded-full p-2"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          aria-label="Next image"
        >
          <ChevronRight size={32} />
        </button>

        {/* Image Container */}
        <motion.div
          className="relative w-full h-full max-w-5xl max-h-[85vh]"
          onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on image
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0.5, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0.5, x: -50 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full"
            >
              <Image
                src={images[currentIndex]}
                alt={`Student achievement ${currentIndex + 1}`}
                layout="fill"
                objectFit="contain"
                className="rounded-lg"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Lightbox;
