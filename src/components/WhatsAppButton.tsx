import React from 'react';
import { ProductItem, buildGeneralWhatsAppUrl, buildWhatsAppEnquiryUrl } from '../data/products';

interface WhatsAppButtonProps {
  product?: ProductItem;
  productName?: string;
  label?: string;
  iconOnly?: boolean;
  variant?: 'primary' | 'outline' | 'subtle' | 'whatsapp';
  className?: string;
}

export const WhatsAppLogo: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.25.59 4.45 1.71 6.39L3.1 29l6.79-1.78a12.74 12.74 0 0 0 6.12 1.56h.01c7.06 0 12.79-5.73 12.79-12.79 0-3.42-1.33-6.63-3.75-9.04A12.7 12.7 0 0 0 16.01 3.2zm0 23.43h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.03 1.06 1.08-3.93-.25-.4a10.6 10.6 0 0 1-1.63-5.65c0-5.86 4.77-10.63 10.63-10.63 2.84 0 5.51 1.11 7.51 3.12a10.56 10.56 0 0 1 3.11 7.51c0 5.87-4.77 10.63-10.62 10.63zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
  </svg>
);

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  product,
  productName,
  label,
  iconOnly = false,
  variant = 'primary',
  className = '',
}) => {
  const href = product
    ? buildWhatsAppEnquiryUrl(product)
    : productName
    ? buildWhatsAppEnquiryUrl(productName)
    : buildGeneralWhatsAppUrl();

  const text =
    label ??
    (product
      ? `Share ${product.name} on WhatsApp`
      : productName
      ? 'WhatsApp Enquiry'
      : 'Chat on WhatsApp');

  const styles =
    variant === 'whatsapp'
      ? 'bg-[#25D366] text-white hover:bg-[#1EBE5D] border border-[#25D366]'
      : variant === 'primary'
      ? 'bg-[#6E0D0D] text-white hover:bg-[#4F0808] border border-[#6E0D0D]'
      : variant === 'outline'
      ? 'bg-transparent text-[#6E0D0D] border border-[#6E0D0D]/55 hover:border-[#6E0D0D] hover:bg-[#6E0D0D] hover:text-white'
      : 'bg-[#FAF5EC] text-[#0F0D0C] border border-[#C8B89E] hover:border-[#6E0D0D] hover:text-[#6E0D0D]';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={text}
      title={text}
      className={`inline-flex items-center justify-center transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E0D0D] ${
        iconOnly ? 'w-10 h-10 rounded-full' : 'gap-2 px-4 py-2.5 text-xs font-bold tracking-wide'
      } ${styles} ${className}`}
    >
      <WhatsAppLogo className={iconOnly ? 'w-5 h-5' : 'w-4 h-4 shrink-0'} />
      {!iconOnly && <span>{text}</span>}
    </a>
  );
};

