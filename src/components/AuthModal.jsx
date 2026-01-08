import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { X, Mail, Lock, User, Calendar, Leaf, Loader2, ArrowRight } from 'lucide-react';

const AuthModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(false); // Default to Signup as per "Get Started" flow
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    age: '',
    gender: 'female' // Default selection
  });

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  console.log('AuthModal is rendering, isOpen:', isOpen);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isLogin) {
        // --- LOGIN LOGIC ---
        const { error } = await supabase.auth.signInWithPassword({
          email: formData.email,
          password: formData.password,
        });
        if (error) throw error;
        
        // On success, close modal and navigate to test
        onClose();
        navigate('/prakriti-test');
        
      } else {
        // --- SIGNUP LOGIC ---
        const { error } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: {
            data: {
              first_name: formData.firstName,
              last_name: formData.lastName,
              age: formData.age,
              gender: formData.gender,
            },
          },
        });
        if (error) throw error;
        
        onClose();
        navigate('/prakriti-test');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const modalContent = (
    <div 
      className="fixed inset-0 flex items-center justify-center px-4" 
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        bottom: 0,
        zIndex: 999999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#263C28]/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, cursor: 'pointer' }}
      ></div>

      {/* Modal Card */}
      <div 
        className="relative bg-[#FFFBF2] w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl overflow-hidden" 
        style={{ position: 'relative', zIndex: 1000000 }}
      >
        
        {/* Decorative Top Leaf */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-12 bg-[#2F4F2F] rounded-b-full flex items-center justify-center">
            <Leaf size={20} className="text-green-100" />
        </div>

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-red-500 transition-colors"
        >
          <X size={24} />
        </button>

        {/* Header */}
        <div className="text-center mt-8 mb-8">
          <h2 className="text-3xl font-serif text-[#1a1a1a]">
            {isLogin ? 'Welcome Back' : 'Begin Journey'}
          </h2>
          <p className="text-gray-500 text-sm mt-2">
            {isLogin ? 'Continue your path to balance.' : 'Discover your true Prakriti today.'}
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-3 bg-red-50 border border-red-100 rounded-xl text-red-600 text-xs text-center">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* --- SIGNUP ONLY FIELDS --- */}
          {!isLogin && (
            <div className="space-y-4 animate-fade-in">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <User size={18} className="absolute left-4 top-3.5 text-gray-400" />
                  <input
                    name="firstName"
                    type="text"
                    placeholder="First Name"
                    required
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-[#2F4F2F] focus:ring-1 focus:ring-[#2F4F2F]"
                  />
                </div>
                <div className="relative">
                  <User size={18} className="absolute left-4 top-3.5 text-gray-400" />
                  <input
                    name="lastName"
                    type="text"
                    placeholder="Last Name"
                    required
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-[#2F4F2F] focus:ring-1 focus:ring-[#2F4F2F]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <Calendar size={18} className="absolute left-4 top-3.5 text-gray-400" />
                  <input
                    name="age"
                    type="number"
                    placeholder="Age"
                    required
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-[#2F4F2F] focus:ring-1 focus:ring-[#2F4F2F]"
                  />
                </div>
                <div className="relative">
                  <select
                    name="gender"
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-sm text-gray-600 focus:outline-none focus:border-[#2F4F2F] focus:ring-1 focus:ring-[#2F4F2F] appearance-none"
                  >
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* --- COMMON FIELDS (Email & Pass) --- */}
          <div className="relative">
            <Mail size={18} className="absolute left-4 top-3.5 text-gray-400" />
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              required
              onChange={handleChange}
              className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-[#2F4F2F] focus:ring-1 focus:ring-[#2F4F2F]"
            />
          </div>

          <div className="relative">
            <Lock size={18} className="absolute left-4 top-3.5 text-gray-400" />
            <input
              name="password"
              type="password"
              placeholder="Password"
              required
              onChange={handleChange}
              className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-[#2F4F2F] focus:ring-1 focus:ring-[#2F4F2F]"
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#2F4F2F] text-white py-4 rounded-xl font-bold text-sm shadow-lg hover:bg-[#1a2e1a] transition-all flex items-center justify-center gap-2 mt-4"
          >
            {loading ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              <>
                {isLogin ? 'Sign In' : 'Create Account'}
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        {/* Toggle Login/Signup */}
        <div className="text-center mt-6">
          <p className="text-gray-500 text-sm">
            {isLogin ? "New to AyuRithm?" : "Already have an account?"}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 font-bold text-[#E07A5F] hover:underline"
            >
              {isLogin ? 'Join Now' : 'Sign In'}
            </button>
          </p>
        </div>

      </div>
    </div>
  );

  // Render modal using React Portal at document body level
  return ReactDOM.createPortal(modalContent, document.body);
};

export default AuthModal;
