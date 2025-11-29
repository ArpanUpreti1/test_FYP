import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { ViewState } from '../types';
import { Mail, Lock, ArrowRight } from 'lucide-react';

interface LoginProps {
  onNavigate: (view: ViewState) => void;
}

export const Login: React.FC<LoginProps> = ({ onNavigate }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(containerRef.current.children,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" }
      );
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login submitted");
  };

  return (
    <div className="flex flex-col justify-center p-8 bg-white/50 h-full">
        <div ref={containerRef} className="w-full">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-serif font-bold text-gray-900 mb-2">Welcome Back</h1>
                <p className="text-gray-500">Please enter your details to sign in.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <Input 
                    type="email" 
                    placeholder="Email address" 
                    icon={<Mail size={20}/>}
                />
                <div className="space-y-1">
                    <Input 
                        type="password" 
                        placeholder="Password" 
                        icon={<Lock size={20}/>}
                    />
                    <div className="flex justify-end">
                        <button type="button" className="text-xs text-primary-600 hover:text-primary-700 font-medium hover:underline">
                            Forgot Password?
                        </button>
                    </div>
                </div>

                <Button fullWidth type="submit" className="mt-2 shadow-lg hover:shadow-primary-500/25 transition-all">
                Log in
                </Button>
            </form>

            <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                <span className="px-4 bg-white/80 backdrop-blur-sm text-gray-400 uppercase tracking-wider">Or continue with</span>
                </div>
            </div>

            <div className="text-center">
                <span className="text-gray-600 text-sm">Don't have an account? </span>
                <button 
                    onClick={() => onNavigate(ViewState.REGISTER)}
                    className="text-primary-700 font-bold hover:underline inline-flex items-center gap-1 group text-sm"
                >
                    Sign up free <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform"/>
                </button>
            </div>
        </div>
    </div>
  );
};