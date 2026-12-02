import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center w-11 h-11 bg-[#6E0D0D] text-[#F5F3EE] border border-[#F5F3EE]/20 shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#4F0808] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E0D0D] cursor-pointer"
    >
      <ArrowUp className="w-4 h-4" strokeWidth={1.75} />
    </button>
  );
};
