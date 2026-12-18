import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Eye, Maximize2, X } from 'lucide-react';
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

  const specSummary = product.dimensionNote
    ? `${product.dimensionNote} · ${product.fabricNote}`
    : product.fabricNote;

  return (
    <>
      <motion.article
        id={`product-${product.id}`}
        initial={disableScrollReveal ? false : { opacity: 0, y: 10 }}
        whileInView={disableScrollReveal ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{
          duration: 0.24,
          delay: Math.min(index * 0.025, 0.1),
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`scroll-mt-24 group flex flex-col h-full bg-[#FAF5EC] border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_rgba(28,25,23,0.16)] ${
          initialOpen
            ? 'border-[#6E0D0D] ring-1 ring-[#6E0D0D]/40 shadow-[0_14px_28px_-12px_rgba(110,13,13,0.2)]'
            : 'border-[#C8B89E] hover:border-[#6E0D0D]/55 shadow-[0_4px_14px_-8px_rgba(28,25,23,0.08)]'
        }`}
      >
        {/* Uniform Portrait Storefront Image Stage */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Quick view ${product.name}`}
          className="relative aspect-[3/4] w-full overflow-hidden bg-[#F5EFE3] p-2 sm:p-3 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#6E0D0D]"
        >
          <ResilientImage
            src={product.image}
            fallbackSrc={product.fallbackImage}
            alt={product.imageAlt}
            className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            containerClassName="w-full h-full"
          />
          <span
            aria-hidden="true"
            className="hidden sm:inline-flex items-center justify-center absolute top-2.5 right-2.5 w-8 h-8 bg-[#1C1917]/80 text-[#FAF5EC] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          >
            <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.75} />
          </span>
        </button>

        {/* Aligned E-Commerce Product Metadata & Action Footer */}
        <div className="flex-1 flex flex-col justify-between p-2 sm:p-3 border-t border-[#C8B89E]/65 bg-[#FAF5EC]">
          <div className="min-w-0">
            <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.05em] text-[#6E0D0D] truncate">
              {product.category} · {product.primaryFabric}
            </p>
            <h3 className="mt-1 font-serif text-[14px] sm:text-base font-bold text-[#0F0D0C] leading-snug line-clamp-2 sm:line-clamp-1">
              {product.name}
            </h3>
            <p className="mt-0.5 text-[11px] sm:text-xs font-semibold text-[#29231E] truncate tabular-nums">
              {specSummary}
            </p>
          </div>

          <div className="mt-2 pt-2 border-t border-[#C8B89E]/55 flex items-center justify-between gap-1.5">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex items-center gap-1 sm:gap-1.5 min-h-[38px] text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F0D0C] hover:text-[#6E0D0D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
              <span>View</span>
              <span className="hidden sm:inline">Details</span>
            </button>

            <WhatsAppButton
              product={product}
              iconOnly
              variant="whatsapp"
              className="!w-9 !h-9 shadow-xs hover:scale-105 transition-transform shrink-0"
            />
          </div>
        </div>
      </motion.article>

      {/* Responsive Quick-View Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-[#1C1917]/90 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full max-h-[92vh] bg-[#FAF5EC] border border-[#B3965E]/70 p-4 sm:p-6 flex flex-col gap-3 sm:gap-4 overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#6E0D0D]">
                    {product.category} · {product.primaryFabric}
                    {product.dimensionNote ? ` · ${product.dimensionNote}` : ''}
                  </p>
                  <h3 className="mt-0.5 font-serif text-xl sm:text-3xl font-bold text-[#0F0D0C]">
                    {product.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close preview"
                  className="inline-flex items-center justify-center w-11 h-11 bg-[#EDE6D8] text-[#1C1917] hover:bg-[#6E0D0D] hover:text-white transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 min-h-0 flex items-center justify-center bg-[#F3E9D6]/75 p-2 sm:p-4 overflow-hidden">
                <ResilientImage
                  src={product.image}
                  fallbackSrc={product.fallbackImage}
                  alt={product.imageAlt}
                  className="max-h-[52vh] sm:max-h-[60vh] w-auto max-w-full object-contain"
                  containerClassName="w-full h-52 sm:h-64"
                />
              </div>

              <div className="pt-3 border-t border-[#C8B89E]/75 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1 text-xs font-semibold text-[#0F0D0C]">
                  <p>
                    <span className="font-bold text-[#6E0D0D] uppercase tracking-wider">
                      Available Fabrics:{' '}
                    </span>
                    {product.availableFabrics.join(' · ')}
                  </p>
                  <p className="text-[#29231E]">{product.fabricNote}</p>
                </div>

                <WhatsAppButton
                  product={product}
                  label="Enquire on WhatsApp"
                  variant="whatsapp"
                  className="min-h-[44px] justify-center px-5"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
