import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { InteractiveDots } from './InteractiveDots';

interface LayoutProps {
  children: React.ReactNode;
  size?: 'md' | 'xl';
}

export const Layout: React.FC<LayoutProps> = ({ children, size = 'md' }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // GSAP QuickSetters for performance
    const xTo = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3" });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -2; // Max 2 degrees tilt
      const rotateY = ((x - centerX) / centerX) * 2;
      
      yTo(rotateX);
      xTo(rotateY);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    window.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const maxWidthClass = size === 'xl' ? 'max-w-5xl' : 'max-w-md';

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 relative overflow-hidden perspective-1000">
      {/* Interactive Background */}
      <InteractiveDots />
      
      {/* Brand Header - Redesigned for Visibility & Creative Touch */}
      <div className="absolute top-6 left-6 md:left-12 z-20 group cursor-pointer">
        <div className="relative">
             {/* Hover Glow Effect */}
             <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-400 to-green-300 rounded-2xl blur opacity-0 group-hover:opacity-40 transition duration-500 will-change-transform group-hover:scale-105"></div>
             
             {/* Main Logo Badge */}
             <div className="relative flex items-center gap-3 bg-white py-3 px-5 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 transition-transform duration-300 group-hover:-translate-y-0.5">
                
                {/* Animated Icon Container */}
                <div className="bg-primary-50 p-2 rounded-lg text-primary-600 border border-primary-100 group-hover:rotate-12 group-hover:bg-primary-600 group-hover:text-white transition-all duration-500 ease-out shadow-inner">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.77 10-10 10Z"/>
                        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
                    </svg>
                </div>

                {/* Text Block */}
                <div className="flex flex-col">
                    <span className="text-xl font-serif font-black text-gray-900 tracking-tight leading-none group-hover:text-primary-700 transition-colors">
                        GAUHATT
                    </span>
                    <span className="text-[10px] font-sans font-bold text-gray-400 uppercase tracking-[0.2em] leading-tight mt-1 group-hover:text-primary-500 transition-colors">
                        Farm to Table
                    </span>
                </div>
             </div>
        </div>
      </div>

      {/* Main Content Card with 3D Tilt */}
      <div 
        ref={cardRef}
        className={`w-full ${maxWidthClass} bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl relative z-10 border border-white/60 flex flex-col overflow-hidden transform-style-3d transition-all duration-500`}
        style={{ transformStyle: 'preserve-3d', perspective: '1000px', minHeight: size === 'xl' ? '600px' : 'auto' }}
      >
        {children}
      </div>
    </div>
  );
};