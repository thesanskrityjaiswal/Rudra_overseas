import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Maximize2, X } from 'lucide-react';
import { ProductItem } from '../data/products';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

interface ProductCardProps {
  product: ProductItem;
  index?: number;
  initialOpen?: boolean;
  disableScrollReveal?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  index = 0,
  initialOpen = false,
  disableScrollReveal = false,
}) => {
  const [lightboxOpen, setLightboxOpen] = useState(initialOpen);

  useEffect(() => {
    if (initialOpen) {
      setLightboxOpen(true);
    }
  }, [initialOpen]);

  return (
    <>
      <motion.article
        id={`product-${product.id}`}
        initial={disableScrollReveal ? false : { opacity: 0, y: 12 }}
        whileInView={disableScrollReveal ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.28, delay: Math.min(index * 0.03, 0.12), ease: [0.16, 1, 0.3, 1] }}
        className={`scroll-mt-24 group flex flex-col bg-[#FAF5EC] border transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(28,25,23,0.18)] ${
          initialOpen
            ? 'border-[#6E0D0D] ring-1 ring-[#6E0D0D]/40 shadow-[0_18px_36px_-14px_rgba(110,13,13,0.2)]'
            : 'border-[#C8B89E]/90 hover:border-[#6E0D0D]/55 shadow-[0_6px_18px_-8px_rgba(28,25,23,0.08)]'
        }`}
      >
        {/* Full-Visibility Portrait Gallery Frame (zero cropping) */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`View full image of ${product.name}`}
          className="relative aspect-[3/4] w-full overflow-hidden bg-gradient-to-b from-[#FCF8F1] to-[#EFE5D5] p-3 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#6E0D0D]"
        >
          <ResilientImage
            src={product.image}
            fallbackSrc={product.fallbackImage}
            alt={product.imageAlt}
            className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            containerClassName="w-full h-full"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 inline-flex items-center justify-center w-8 h-8 bg-[#1C1917]/80 text-[#FAF5EC] opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-sm"
          >
            <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.75} />
          </span>
        </button>

        {/* Minimal Footer: Visual First + WhatsApp Logo */}
        <div className="p-4 sm:p-5 border-t border-[#C8B89E]/70 bg-[#F7F0E3] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-[1.4rem] font-bold text-[#0F0D0C] leading-tight truncate">
              {product.name}
            </h3>
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6E0D0D] block mt-1">
              {product.category}
            </span>
            {product.dimensionNote && (
              <p className="mt-1 text-xs font-bold tracking-wide text-[#0F0D0C] tabular-nums">
                {product.dimensionNote}
              </p>
            )}
          </div>

          <WhatsAppButton
            product={product}
            iconOnly
            variant="whatsapp"
            className="shadow-xs hover:scale-105 transition-transform"
          />
        </div>
      </motion.article>

      {/* Full-Screen Lightbox Preview */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-[#1C1917]/90 backdrop-blur-xs flex items-center justify-center p-3 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full max-h-[92vh] bg-[#FAF5EC] border border-[#B3965E]/60 p-3.5 sm:p-6 flex flex-col gap-3 sm:gap-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6E0D0D]">
                    {product.category}
                    {product.dimensionNote ? ` · ${product.dimensionNote}` : ''}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F0D0C] truncate">
                    {product.name}
                  </h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <WhatsAppButton
                    product={product}
                    iconOnly
                    variant="whatsapp"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label="Close preview"
                    className="inline-flex items-center justify-center w-10 h-10 bg-[#EDE6D8] text-[#1C1917] hover:bg-[#6E0D0D] hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex-1 min-h-0 flex items-center justify-center bg-[#F3E9D6]/60 p-2 overflow-hidden">
                <ResilientImage
                  src={product.image}
                  fallbackSrc={product.fallbackImage}
                  alt={product.imageAlt}
                  className="max-h-[68vh] sm:max-h-[72vh] w-auto max-w-full object-contain"
                  containerClassName="w-full h-56 sm:h-64"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
