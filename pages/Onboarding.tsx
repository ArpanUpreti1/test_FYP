import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Button } from '../components/ui/Button';
import { playTextToSpeech } from '../services/ttsService';
import { Volume2, Users, Map, CheckCircle, ArrowRight } from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1544256962-4b2a8f8d8338?q=80&w=2070&auto=format&fit=crop", 
    title: "Welcome to Gauhatt",
    description: "Connect directly with Nepal's local farmers. Experience the taste of authentic, fresh produce delivered from the Himalayas to your doorstep."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1589923188900-85dae5233271?q=80&w=2070&auto=format&fit=crop", 
    title: "Empowering Farmers",
    description: "We eliminate the middlemen, ensuring fair prices for our hardworking farmers across all 7 provinces of Nepal."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1615811361524-78891518f956?q=80&w=2070&auto=format&fit=crop", 
    title: "Fresh & Organic",
    description: "Sustainably grown, hand-picked, and delivered with care. Join thousands of happy households eating healthier today."
  }
];

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  useEffect(() => {
    if (imageRef.current && textRef.current) {
      // Animate Image transition
      gsap.fromTo(imageRef.current, 
        { opacity: 0.8, scale: 1.05 }, 
        { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" }
      );
      
      // Animate Text
      gsap.fromTo(textRef.current.children, 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" }
      );
    }
  }, [currentSlide]);
  
  // Initial stats animation
  useEffect(() => {
    if (statsRef.current) {
        gsap.fromTo(statsRef.current.children,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, delay: 0.5, stagger: 0.1, ease: "back.out(1.7)" }
        );
    }
  }, []);

  const handleTTS = () => {
    const slide = slides[currentSlide];
    playTextToSpeech(`${slide.title}. ${slide.description}`);
  };

  const progress = ((currentSlide + 1) / slides.length) * 100;

  return (
    <div className="w-full h-full grid md:grid-cols-2">
      {/* Left Column: Image Area */}
      <div className="relative h-64 md:h-full overflow-hidden bg-gray-900">
        <div ref={imageRef} className="absolute inset-0 w-full h-full">
            <img 
                src={slides[currentSlide].image} 
                alt="Onboarding" 
                className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent md:bg-gradient-to-r md:from-transparent md:to-black/40"></div>
        </div>
        
        {/* Mobile-only text overlay, hidden on desktop */}
        <div className="absolute bottom-4 left-4 md:hidden z-20 text-white/90 text-xs font-medium bg-black/30 px-2 py-1 rounded backdrop-blur-sm">
           Nepal Agriculture
        </div>
        
        <div className="hidden md:flex absolute bottom-8 left-8 gap-4 z-20">
             {slides.map((_, idx) => (
                 <button 
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/60'}`}
                 />
             ))}
        </div>
      </div>

      {/* Right Column: Content Area */}
      <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16 bg-white relative">
        <div className="absolute top-8 right-8 text-sm font-medium text-gray-400">
            {currentSlide + 1} / {slides.length}
        </div>

        <div ref={textRef} className="mb-auto mt-auto md:mt-0">
            <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-primary-50 text-primary-700 text-xs font-bold rounded-full uppercase tracking-wider">
                    {currentSlide === 0 ? 'Welcome' : currentSlide === 1 ? 'Mission' : 'Quality'}
                </span>
            </div>
            
            <div className="flex items-start justify-between gap-4 mb-6">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 leading-tight">
                    {slides[currentSlide].title}
                </h2>
                <button 
                    onClick={handleTTS} 
                    className="flex-shrink-0 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-full p-3 transition-all transform hover:scale-110" 
                    title="Read Aloud"
                >
                    <Volume2 size={24} />
                </button>
            </div>
            
            <p className="text-gray-600 text-lg leading-relaxed mb-8 md:pr-8">
                {slides[currentSlide].description}
            </p>
        </div>

        {/* Stats Row */}
        <div ref={statsRef} className="grid grid-cols-3 gap-4 mb-10 py-6 border-y border-gray-100">
            <div className="text-center group cursor-default">
                <div className="flex justify-center text-primary-600 mb-2 group-hover:scale-110 transition-transform"><Users size={24}/></div>
                <div className="text-lg font-bold text-gray-900">5k+</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">Farmers</div>
            </div>
            <div className="text-center group cursor-default">
                <div className="flex justify-center text-primary-600 mb-2 group-hover:scale-110 transition-transform"><Map size={24}/></div>
                <div className="text-lg font-bold text-gray-900">77</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">Districts</div>
            </div>
            <div className="text-center group cursor-default">
                <div className="flex justify-center text-primary-600 mb-2 group-hover:scale-110 transition-transform"><CheckCircle size={24}/></div>
                <div className="text-lg font-bold text-gray-900">100%</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">Organic</div>
            </div>
        </div>

        {/* Action Area */}
        <div className="flex items-center justify-between gap-4 mt-auto">
            <Button 
                variant="ghost" 
                onClick={onComplete} 
                className="text-gray-500 hover:text-gray-900 px-0 hover:bg-transparent"
            >
                Skip Intro
            </Button>
            
            <Button 
                onClick={handleNext} 
                className="px-8 py-4 text-lg shadow-xl shadow-primary-500/30 hover:shadow-primary-500/40 transform hover:-translate-y-0.5"
            >
                {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
                <ArrowRight size={20} className="ml-2" />
            </Button>
        </div>
        
        {/* Mobile Progress Bar (Hidden on desktop as we use dots) */}
        <div className="md:hidden absolute bottom-0 left-0 w-full h-1 bg-gray-100">
            <div 
                className="h-full bg-primary-600 transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
            />
        </div>
      </div>
    </div>
  );
};