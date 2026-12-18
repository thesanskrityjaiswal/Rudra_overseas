import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { ProductItem } from '../data/products';
import { ProductCard } from './ProductCard';

interface FeaturedCarouselProps {
  products: ProductItem[];
}

export const FeaturedCarousel: React.FC<FeaturedCarouselProps> = ({ products }) => {
  const [visibleCount, setVisibleCount] = useState(4);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = React.useRef<number | null>(null);

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCount(4);
      } else if (window.innerWidth >= 768) {
        setVisibleCount(3);
      } else if (window.innerWidth >= 340) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    };
    updateCount();
    window.addEventListener('resize', updateCount, { passive: true });
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const maxIndex = Math.max(0, products.length - visibleCount);

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused || maxIndex === 0) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPaused, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0]?.clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative touch-pan-y"
    >
      {/* Sliding Carousel Track */}
      <div className="overflow-hidden -mx-1.5 sm:-mx-3 px-0.5 py-2 touch-pan-y">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
          style={{
            transform: `translate3d(-${(currentIndex * 100) / visibleCount}%, 0, 0)`,
          }}
        >
          {products.map((product, idx) => (
            <div
              key={product.id}
              style={{ flex: `0 0 ${100 / visibleCount}%` }}
              className="px-1.5 sm:px-3"
            >
              <ProductCard product={product} index={idx} disableScrollReveal />
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Controls Bar */}
      <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Featured slides">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show slide ${idx + 1}`}
                onClick={() => setCurrentIndex(idx)}
                className="py-2 px-0.5 cursor-pointer flex items-center"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    active
                      ? 'w-7 bg-[#6E0D0D]'
                      : 'w-2 bg-[#B3965E]/55 hover:bg-[#6E0D0D]/65'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Resume automatic showcase' : 'Pause automatic showcase'}
            title={isPaused ? 'Play auto-glide' : 'Pause auto-glide'}
            className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-[#FAF5EC] border border-[#C8B89E] text-[#1C1917] hover:border-[#6E0D0D] hover:text-[#6E0D0D] transition-colors cursor-pointer"
          >
            {isPaused ? <Play className="w-4 h-4 ml-0.5" /> : <Pause className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous featured products"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-[#FAF5EC] border border-[#C8B89E] text-[#1C1917] hover:bg-[#6E0D0D] hover:text-white hover:border-[#6E0D0D] transition-colors cursor-pointer shadow-xs"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next featured products"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-[#FAF5EC] border border-[#C8B89E] text-[#1C1917] hover:bg-[#6E0D0D] hover:text-white hover:border-[#6E0D0D] transition-colors cursor-pointer shadow-xs"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
