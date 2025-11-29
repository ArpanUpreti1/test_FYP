import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { UserRole, ViewState } from '../types';
import { User, Mail, UserPlus, Tractor, Image as ImageIcon, Check, MapPin, Phone, ChevronRight, ChevronLeft, Lock } from 'lucide-react';
import { nepalDistricts } from '../data/districts';

interface RegisterProps {
  onNavigate: (view: ViewState) => void;
}

interface FormData {
  username: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  district: string;
  // Farmer specific
  farmName: string;
  address: string;
  crops: string[];
}

const INITIAL_DATA: FormData = {
  username: '',
  email: '',
  phoneNumber: '',
  password: '',
  confirmPassword: '',
  district: '',
  farmName: '',
  address: '',
  crops: []
};

export const Register: React.FC<RegisterProps> = ({ onNavigate }) => {
  const [role, setRole] = useState<UserRole>(UserRole.USER);
  const [farmerStep, setFarmerStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(INITIAL_DATA);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [isLoading, setIsLoading] = useState(false);
  
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (formRef.current) {
      gsap.fromTo(formRef.current,
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }
      );
    }
  }, [role, farmerStep]);

  const handleRoleSwitch = (newRole: UserRole) => {
    if (role !== newRole) {
      setRole(newRole);
      setFarmerStep(1);
      setErrors({});
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCropToggle = (cropId: string) => {
    setFormData(prev => {
      const crops = prev.crops.includes(cropId)
        ? prev.crops.filter(c => c !== cropId)
        : [...prev.crops, cropId];
      return { ...prev, crops };
    });
  };

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validateStep1 = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    
    if (!formData.username.trim()) newErrors.username = "Username is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    
    // Strict Phone Number Validation
    const phoneDigits = formData.phoneNumber.replace(/\D/g, '');
    if (!formData.phoneNumber.trim()) {
        newErrors.phoneNumber = "Phone number is required";
    } else if (phoneDigits.length !== 10) {
        newErrors.phoneNumber = "Phone number must be exactly 10 digits";
    } else if (!/^\d+$/.test(phoneDigits)) {
        newErrors.phoneNumber = "Phone number must contain only numbers";
    }
    
    if (role === UserRole.USER && !formData.district) newErrors.district = "District is required";
    
    // Strong Password Validation
    if (!formData.password) {
        newErrors.password = "Password is required";
    } else {
        if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        } else if (!/[0-9]/.test(formData.password)) {
            newErrors.password = "Password must contain at least one number";
        } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)) {
            newErrors.password = "Password must contain at least one special character";
        }
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    
    if (!formData.farmName.trim()) newErrors.farmName = "Farm Name is required";
    if (!formData.district) newErrors.district = "District is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) {
      setFarmerStep(2);
    }
  };

  const handleSubmit = async () => {
    const isValid = role === UserRole.USER ? validateStep1() : validateStep2();
    if (!isValid) return;

    setIsLoading(true);
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log("Registered:", formData);
      onNavigate(ViewState.LOGIN);
    } catch (error) {
      console.error("Registration failed", error);
      alert("Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const DistrictSelect = () => (
    <div className="mb-4">
        <div className="relative">
        <select 
            name="district"
            value={formData.district}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 bg-white border ${errors.district ? 'border-red-500' : 'border-gray-200'} rounded-lg text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow`}
        >
            <option value="" disabled>Select District</option>
            {Object.entries(nepalDistricts).map(([province, districts]) => (
            <optgroup key={province} label={province}>
                {districts.map(d => (
                <option key={d} value={d}>{d}</option>
                ))}
            </optgroup>
            ))}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 1L6 6L11 1"/></svg>
        </div>
        </div>
        {errors.district && <p className="mt-1 text-xs text-red-500 animate-pulse">{errors.district}</p>}
    </div>
  );

  return (
    <div className="flex flex-col p-8 bg-white/50 h-full overflow-y-auto">
        <div className="w-full">
            <div className="mb-6 text-center">
                <h1 className="text-3xl font-serif font-bold text-gray-900">Create Account</h1>
                <p className="text-gray-500 text-sm mt-1">Join our community today.</p>
            </div>

            {/* Custom Role Selector */}
            <div className="flex gap-4 mb-6 p-1 bg-gray-100 rounded-xl">
                <button
                onClick={() => handleRoleSwitch(UserRole.USER)}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg font-medium transition-all duration-300 text-sm ${
                    role === UserRole.USER 
                    ? 'bg-white text-primary-600 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                >
                <UserPlus size={16} />
                <span>Consumer</span>
                </button>
                <button
                onClick={() => handleRoleSwitch(UserRole.FARMER)}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg font-medium transition-all duration-300 text-sm ${
                    role === UserRole.FARMER 
                    ? 'bg-white text-primary-600 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                >
                <Tractor size={16} />
                <span>Farmer</span>
                </button>
            </div>

            {role === UserRole.FARMER && (
                 <div className="flex items-center mb-6">
                    <div className={`flex-1 h-1 rounded-full ${farmerStep >= 1 ? 'bg-primary-500' : 'bg-gray-200'}`}></div>
                    <div className={`mx-2 text-xs font-bold ${farmerStep >= 2 ? 'text-primary-600' : 'text-gray-400'}`}>Step {farmerStep}/2</div>
                    <div className={`flex-1 h-1 rounded-full ${farmerStep >= 2 ? 'bg-primary-500' : 'bg-gray-200'}`}></div>
                 </div>
            )}

            <div ref={formRef}>
                {/* Unified Form Rendering based on state */}
                {(role === UserRole.USER || (role === UserRole.FARMER && farmerStep === 1)) && (
                    <div className="space-y-3 animate-fadeIn">
                        <Input 
                            name="username"
                            value={formData.username}
                            onChange={handleInputChange}
                            placeholder="Full Name" 
                            icon={<User size={18} />} 
                            error={errors.username}
                        />
                        <Input 
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="Email address" 
                            icon={<Mail size={18} />} 
                            error={errors.email}
                        />
                        <Input 
                            name="phoneNumber"
                            type="tel"
                            value={formData.phoneNumber}
                            onChange={handleInputChange}
                            placeholder="Phone Number" 
                            icon={<Phone size={18} />} 
                            error={errors.phoneNumber}
                        />
                        
                        {role === UserRole.USER && <DistrictSelect />}

                        <div className="grid grid-cols-2 gap-3">
                            <Input 
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                placeholder="Password" 
                                icon={<Lock size={18} />} 
                                error={errors.password}
                            />
                            <Input 
                                name="confirmPassword"
                                type="password"
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                                placeholder="Confirm" 
                                icon={<Check size={18} />} 
                                error={errors.confirmPassword}
                            />
                        </div>
                    </div>
                )}

                {role === UserRole.FARMER && farmerStep === 2 && (
                    <div className="space-y-3 animate-fadeIn">
                        <Input 
                            name="farmName"
                            value={formData.farmName}
                            onChange={handleInputChange}
                            placeholder="Farm Name" 
                            icon={<Tractor size={18} />}
                            error={errors.farmName}
                        />
                        
                        <DistrictSelect />

                        <Input 
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            placeholder="Complete farm address" 
                            icon={<MapPin size={18} />}
                            error={errors.address}
                        />

                        <div className="mb-4 bg-gray-50 p-3 rounded-lg border border-gray-100">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Primary Crops</label>
                            <div className="grid grid-cols-2 gap-2">
                                {[
                                    {id: 'veg', label: 'Vegetables'},
                                    {id: 'grain', label: 'Grain'},
                                    {id: 'fruits', label: 'Fruits'},
                                    {id: 'pulses', label: 'Pulses'},
                                ].map((crop) => (
                                    <label key={crop.id} className="flex items-center space-x-2 cursor-pointer group hover:bg-white p-1 rounded transition-colors">
                                        <div className={`w-4 h-4 border rounded flex items-center justify-center transition-colors ${formData.crops.includes(crop.id) ? 'bg-primary-600 border-primary-600' : 'bg-white border-gray-300'}`}>
                                            {formData.crops.includes(crop.id) && <Check size={12} className="text-white" />}
                                        </div>
                                        <input 
                                            type="checkbox" 
                                            className="hidden" 
                                            checked={formData.crops.includes(crop.id)}
                                            onChange={() => handleCropToggle(crop.id)}
                                        />
                                        <span className="text-sm text-gray-600">{crop.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="group cursor-pointer">
                                <div className="h-20 bg-gray-50 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-200 group-hover:border-primary-400 overflow-hidden relative transition-all">
                                    <img 
                                        src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=200&auto=format&fit=crop" 
                                        alt="Farm Preview" 
                                        className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity"
                                    />
                                    <div className="z-10 bg-white/90 p-1.5 rounded-full shadow-sm">
                                        <ImageIcon className="text-gray-600" size={16} />
                                    </div>
                                </div>
                                <p className="text-[10px] text-center mt-1 text-gray-500">Farm Photo</p>
                            </div>
                            <div className="group cursor-pointer">
                                <div className="h-20 bg-gray-50 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-200 group-hover:border-primary-400 transition-all">
                                    <div className="text-center">
                                        <ImageIcon className="text-gray-400 group-hover:text-primary-500 mx-auto mb-1" size={20} />
                                    </div>
                                </div>
                                <p className="text-[10px] text-center mt-1 text-gray-500">ID Proof</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="mt-6">
                {role === UserRole.USER ? (
                    <Button fullWidth onClick={handleSubmit} disabled={isLoading} className="py-3 shadow-lg shadow-primary-500/20 hover:shadow-primary-500/30">
                    {isLoading ? 'Creating Account...' : 'Create Account'}
                    </Button>
                ) : (
                    <div className="flex gap-3">
                        {farmerStep === 2 && (
                            <Button variant="outline" onClick={() => setFarmerStep(1)} className="px-3">
                                <ChevronLeft size={20} />
                            </Button>
                        )}
                        {farmerStep === 1 ? (
                            <Button fullWidth onClick={handleNext} className="shadow-lg shadow-primary-500/20">
                                Next Step <ChevronRight size={18} className="ml-1" />
                            </Button>
                        ) : (
                            <Button fullWidth onClick={handleSubmit} disabled={isLoading} className="flex-1 shadow-lg shadow-primary-500/20">
                                {isLoading ? 'Processing...' : 'Complete Registration'}
                            </Button>
                        )}
                    </div>
                )}

                <div className="text-center mt-4">
                    <span className="text-sm text-gray-600">Already have an account? </span>
                    <button 
                        onClick={() => onNavigate(ViewState.LOGIN)}
                        className="text-sm text-primary-600 font-bold hover:underline"
                    >
                        Log in
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};