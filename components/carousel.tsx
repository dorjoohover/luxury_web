import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CardImageCarouselProps {
  images: string[];
  isHovered: boolean;
  onImageClick: (imageIndex: number) => void;
}

export function CardImageCarousel({
  images,
  isHovered,
  onImageClick,
}: CardImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showArrows, setShowArrows] = useState(false);

  // Auto-slide functionality
  useEffect(() => {
    if (isPaused || images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3500); // 3.5 seconds

    return () => clearInterval(interval);
  }, [isPaused, images.length]);

  // Pause on hover
  useEffect(() => {
    if (isHovered) {
      setIsPaused(true);
      setShowArrows(true);
    } else {
      setIsPaused(false);
      setShowArrows(false);
    }
  }, [isHovered]);

  const goToNext = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setCurrentIndex((prev) => (prev + 1) % images.length);
    },
    [images.length]
  );

  const goToPrevious = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    },
    [images.length]
  );

  const goToSlide = useCallback((index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex(index);
  }, []);

  const handleImageClick = useCallback(() => {
    onImageClick(currentIndex);
  }, [currentIndex, onImageClick]);

  return (
    <div className="relative w-full h-full" onClick={handleImageClick}>
      {/* Image Display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, scale: isHovered ? 1.05 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 "
        >
          <Image
            src={`/api/file/${images[currentIndex]}`}
            alt={`Slide ${currentIndex + 1}`}
            fill
            className="w-full h-full object-cover"
            draggable="false"
          />
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows (visible on hover) */}
      {images.length > 1 && (
        <>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: showArrows ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            onClick={goToPrevious}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg backdrop-blur-sm transition-all"
            style={{ pointerEvents: showArrows ? "auto" : "none" }}
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5 text-neutral-800" />
          </motion.button>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: showArrows ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            onClick={goToNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg backdrop-blur-sm transition-all"
            style={{ pointerEvents: showArrows ? "auto" : "none" }}
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5 text-neutral-800" />
          </motion.button>
        </>
      )}

      {/* Dot Indicators (always visible at bottom) */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={(e) => goToSlide(index, e)}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className={`rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "w-8 h-2.5 bg-primary shadow-lg"
                  : "w-2.5 h-2.5 bg-white/70 hover:bg-white hover:scale-125"
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
