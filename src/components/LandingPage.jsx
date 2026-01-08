import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, ArrowDown, User, LogOut } from 'lucide-react';
import AuthModal from './AuthModal';
import { supabase } from '../supabaseClient';

const LandingPage = () => {
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  // Check if user is logged in
  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setIsLoggedIn(!!session);
    };
    checkUser();

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setIsLoggedIn(!!session);
    });

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  const handleGetStartedClick = () => {
    if (isLoggedIn) {
      // If logged in, go directly to test
      navigate('/prakriti-test');
    } else {
      // Otherwise, show auth modal
      console.log('Get Started button clicked!');
      setAuthModalOpen(true);
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      setIsLoggedIn(false);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBF2] text-gray-900 font-sans selection:bg-green-200">
      
      {/* --- NAVBAR --- */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto relative z-10">
        {/* Logo */}
        <div className="flex flex-col">
          <h1 className="text-2xl font-serif font-bold tracking-wide text-[#2F4F2F]">AYURITHM</h1>
          <span className="text-xs text-green-700 tracking-widest uppercase">Ayurveda & AI</span>
        </div>

        {/* Center Links */}
        <div className="hidden md:flex space-x-12 font-medium text-gray-600">
          <a href="/" className="hover:text-green-800 transition">Home</a>
          <a href="#about" className="hover:text-green-800 transition">About</a>
          <a href="#services" className="hover:text-green-800 transition">Services +</a>
          <a href="#contact" className="hover:text-green-800 transition">Contact</a>
        </div>

        {/* Right Side: Socials + CTA */}
        <div className="flex items-center space-x-6">
          {/* Social Icons (Hidden on mobile) */}
          <div className="hidden lg:flex items-center space-x-3 text-gray-600">
            <div className="w-8 h-[1px] bg-gray-400 mr-2"></div> {/* The line separator */}
            <Facebook size={18} className="hover:text-green-800 cursor-pointer" />
            <Twitter size={18} className="hover:text-green-800 cursor-pointer" />
            <Instagram size={18} className="hover:text-green-800 cursor-pointer" />
            <Linkedin size={18} className="hover:text-green-800 cursor-pointer" />
          </div>

          {/* User Actions */}
          {isLoggedIn ? (
            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigate('/profile')}
                className="bg-[#2F4F2F] text-white px-6 py-3 rounded-full font-medium hover:bg-[#1a2e1a] transition shadow-lg flex items-center gap-2"
              >
                <User size={18} />
                <span>Profile</span>
              </button>
              <button 
                onClick={handleLogout}
                className="bg-red-50 text-red-600 px-4 py-3 rounded-full font-medium hover:bg-red-100 transition"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <button 
              onClick={handleGetStartedClick}
              className="bg-[#263C28] text-white px-8 py-3 rounded-full font-medium hover:bg-green-900 transition shadow-lg relative z-20 cursor-pointer"
              type="button"
            >
              Get Started
            </button>
          )}
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <main className="max-w-7xl mx-auto px-8 pt-12 pb-20 relative">
        
        {/* Background Decorative Line Art (Simulated) */}
        <div className="absolute top-20 left-[-50px] opacity-10 pointer-events-none">
           <svg width="400" height="600" viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path d="M100 50 C 150 100, 50 150, 100 250" stroke="black" strokeWidth="2" />
             {/* This simulates the 'face' line art in the background */}
           </svg>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* LEFT CONTENT */}
          <div className="z-10">
            <h1 className="text-6xl md:text-7xl font-serif leading-[1.1] mb-8 text-[#1a1a1a]">
              Discover Your <br />
              <span className="italic font-light">True</span> Prakriti.
            </h1>
            
            <p className="text-gray-600 text-lg leading-relaxed max-w-md mb-10">
              Welcome to AyuRithm. We blend ancient Ayurvedic wisdom with modern AI to personalize your diet, lifestyle, and well-being.
            </p>

            {/* Scroll Down Indicator */}
            <div className="flex items-center space-x-4">
              <div className="h-14 w-8 border-2 border-gray-300 rounded-full flex justify-center pt-2">
                <ArrowDown size={16} className="text-gray-400 animate-bounce" />
              </div>
              <span className="text-sm text-gray-400 font-medium">SCROLL DOWN</span>
            </div>
          </div>

          {/* RIGHT CONTENT (Image Grid) */}
          <div className="relative h-[600px] w-full hidden md:block">
            
            {/* Image 1: Top Right (Face/Skin) */}
            <div className="absolute top-0 right-10 w-48 h-48 bg-orange-100 rounded-[2rem] overflow-hidden shadow-xl z-20 hover:scale-105 transition duration-500">
               <img src="https://aatmashantiwellness.com/img/Doshas%20in%20Ayurveda%20(Medium).webp" alt="Skin Care" className="w-full h-full object-cover" />
            </div>
            {/* Floating Badge 1 */}
            <div className="absolute top-16 right-[14rem] bg-[#EACFB6] px-4 py-2 rounded-lg shadow-md z-30">
               <span className="font-serif font-semibold text-[#5A3E2B]"> Know your Prakriti</span>
               {/* Little arrow pointing right */}
               <div className="absolute top-1/2 -right-2 w-4 h-4 bg-[#EACFB6] transform -translate-y-1/2 rotate-45"></div>
            </div>

            {/* Image 2: Main Center (Massage/Relaxation) */}
            <div className="absolute top-40 left-10 w-72 h-80 bg-green-100 rounded-[2.5rem] overflow-hidden shadow-2xl z-10 hover:scale-105 transition duration-500">
              <img src="https://www.ayurvedacollege.net/images/blogs/blog20.jpg" alt="Ayurvedic Massage" className="w-full h-full object-cover" />
            </div>
             {/* Floating Badge 2 */}
            <div className="absolute bottom-40 left-[18rem] bg-[#2F4F2F] text-white px-5 py-2 rounded-lg shadow-md z-30">
               <span className="font-medium">Healthy Food</span>
               {/* Little arrow pointing left */}
               <div className="absolute top-1/2 -left-1 w-4 h-4 bg-[#2F4F2F] transform -translate-y-1/2 rotate-45"></div>
            </div>
            
            {/* Image 3: Bottom Right (Tech/Medical) */}
            <div className="absolute bottom-20 right-0 w-56 h-56 bg-blue-50 rounded-[2rem] overflow-hidden shadow-xl z-20 hover:scale-105 transition duration-500">
               <img src="https://dhanvantariclinic.com/wp-content/uploads/2025/05/Gastrointestinal-Disorders-Treatment.png" alt="Diabetes Monitoring" className="w-full h-full object-cover" />
            </div>
            {/* Floating Badge 3 */}
            <div className="absolute top-[22rem] right-[-1rem] bg-[#C1E1C1] px-4 py-2 rounded-lg shadow-md z-30 rotate-12">
               <span className="font-semibold text-green-900">Avoid Disorders</span>
               <div className="absolute bottom-0 left-1/2 w-4 h-4 bg-[#C1E1C1] transform translate-y-1/2 rotate-45"></div>
            </div>

            {/* Decorative Stars/Sparkles */}
            <div className="absolute top-10 left-32 text-orange-300 text-4xl">✦</div>
            <div className="absolute bottom-40 right-64 text-green-700 text-2xl">✦</div>
          </div>
        </div>
      </main>

      {/* --- MOBILE ONLY HERO IMAGE (Fallback) --- */}
      <div className="md:hidden px-8 pb-12">
        <div className="w-full h-64 bg-green-100 rounded-3xl overflow-hidden shadow-lg relative">
            <img src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop" alt="Ayurveda" className="w-full h-full object-cover" />
            <div className="absolute bottom-4 left-4 bg-white px-4 py-2 rounded-lg shadow-md">
                <span className="font-bold text-green-900">Start Journey</span>
            </div>
      {/* Render the Auth Modal */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setAuthModalOpen(false)} 
      />

        </div>
      </div>

    </div>
  );
};

export default LandingPage;
