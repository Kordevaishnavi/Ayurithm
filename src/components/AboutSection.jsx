import React, { useState } from 'react';
import { Leaf, Brain, Activity, ArrowRight, CheckCircle2, X, Sparkles, Scroll, Heart, Utensils, TargetIcon, Locate, LocateIcon, MapPinIcon } from 'lucide-react';

// --- COMPONENT 1: THE CUTE STORY CARD ---
const StoryCard = ({ icon: Icon, title, text, color, rotate, delay }) => (
  <div 
    className={`relative group bg-white p-6 rounded-[2rem] shadow-xl border-2 border-gray-100 w-64 flex-shrink-0 cursor-default transform transition-all duration-500 hover:scale-105 hover:rotate-0 ${rotate}`}
    style={{ animationDelay: delay }}
  >
    {/* Cute Header Background */}
    <div className={`absolute top-0 left-0 w-full h-24 ${color} rounded-t-[1.8rem] -z-10`}></div>
    
    {/* Floating Icon Badge */}
    <div className="bg-white w-16 h-16 rounded-full shadow-md flex items-center justify-center mx-auto -mt-2 mb-4 group-hover:animate-bounce">
      <Icon size={28} className="text-gray-700" />
    </div>

    {/* Content */}
    <h3 className="text-xl font-serif font-bold text-center text-gray-800 mb-3">{title}</h3>
    <p className="text-sm text-center text-gray-500 leading-relaxed font-medium">
      {text}
    </p>

    {/* Cute Decorative Sparkle */}
    <Sparkles className="absolute top-4 right-4 text-white/60 w-5 h-5" />
  </div>
);


// --- COMPONENT 2: THE MODAL OVERLAY ---
const StoryModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      {/* Backdrop with Blur */}
      <div 
        className="absolute inset-0 bg-[#2F4F2F]/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Modal Container */}
      <div className="relative bg-[#FFFBF2] w-full max-w-5xl rounded-[3rem] p-8 md:p-12 shadow-2xl overflow-hidden animate-fade-in-up">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 bg-white p-2 rounded-full shadow-md hover:bg-red-50 hover:text-red-500 transition-colors z-20"
        >
          <X size={24} />
        </button>

        {/* Header */}
        <div className="text-center mb-12">
          <span className="bg-orange-100 text-orange-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">How Ayurithm Works</span>
          <h2 className="text-3xl md:text-4xl font-serif text-[#2F4F2F] mt-4">
            Your Smart Guide to<br/> Everyday Wellness.
          </h2>
        </div>

        {/* The Cards Row (Horizontal Scroll on Mobile) */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-6 pb-4 overflow-x-auto md:overflow-visible">
          
          <StoryCard 
            icon={Scroll} 
            title="The Knowledge" 
            text="AyuRithm is built on authentic Ayurvedic principles combined with modern medical nutrition and safety guidelines. Every suggestion is based on verified health knowledge, not guesswork."
            color="bg-green-200"
            rotate="-rotate-6"
          />
          
          <StoryCard 
            icon={Activity} 
            title="The Safety first approach" 
            text="We consider your health conditions, allergies, medications, and dietary restrictions before giving any advice."
            color="bg-orange-200"
            rotate="rotate-3"
          />
          
          <StoryCard 
            icon={Brain} 
            title="Personalized for You" 
            text="Your body type (dosha), season, location, and health profile are used to create recommendations that suit your lifestyle—not generic advice."
            color="bg-blue-200"
            rotate="-rotate-3"
          />

          <StoryCard 
            icon={Heart} 
            title="Your Wellness Guide" 
            text="From food and drinks to yoga and daily habits, AyuRithm helps you make better choices every day—simply, safely, and naturally."
            color="bg-red-200"
            rotate="rotate-6"
          />

        </div>

      </div>
    </div>
  );
};


// --- MAIN SECTION WITH TRIGGER ---
const AboutSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section id="about" className="py-24 bg-[#FFFBF2] relative overflow-hidden scroll-mt-20">
        
        {/* Decorative Background Element (Subtle Leaf Pattern) */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-50 rounded-full blur-3xl opacity-50 -z-10 translate-x-1/2 -translate-y-1/2"></div>

        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* --- LEFT COLUMN: IMAGERY --- */}
            <div className="relative">
              
              {/* Main Image (Ayurvedic/Herbal Focus) */}
              <div className="w-full h-[500px] bg-[#E8E6D9] rounded-[3rem] overflow-hidden shadow-2xl relative z-10">
                <img 
                  src="https://mir-s3-cdn-cf.behance.net/projects/404/0d5bd7195877503.6615a31be412f.jpg" 
                  alt="Herbs and Spices" 
                  className="w-full h-full object-cover opacity-90 hover:scale-105 transition duration-700" 
                />
              </div>

              {/* Secondary Image (Tech/Lifestyle Focus) - Overlapping */}
              <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-white p-2 rounded-[2rem] shadow-xl z-20 hidden md:block">
                <div className="w-full h-full bg-green-100 rounded-[1.5rem] overflow-hidden">
                   <img 
                     src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiz4Vix3q-k2pA3XcqQtRIdFSTInY-ngUYGhABQP1CM_Hr7bEAw3WUAZxnQyXS1PFQLy33xwIT2CU0z4xUaszX1qCb2B_1lYgBpWrgFsV3KHl_KOZoCG7tyxw_79piPd17gXK1N65UTUqKWYJ4r-dj93FFVh9bGp9BpL7SC0Zm150T_CZ1HRxh2BxgQGkE/w515-h515/Ayurveda%20Artificial%20Intelligence%20.jpg" 
                     alt="Tech Health App" 
                     className="w-full h-full object-cover" 
                   />
                </div>
              </div>

              {/* Floating Badge (Tech Validation) */}
              <div className="absolute top-10 -left-8 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-green-100 z-30 flex items-center gap-3 animate-pulse">
                <div className="bg-green-100 p-2 rounded-full text-green-800">
                  <MapPinIcon size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">KONKAN</p>
                  <p className="text-lg font-serif font-bold text-[#2F4F2F]">Focused</p>
                </div>
              </div>

              {/* Decor: Dots */}
              <div className="absolute -z-10 top-[-20px] left-[-20px] text-orange-200/50">
                 <svg width="100" height="100" fill="currentColor">
                   <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                     <circle cx="2" cy="2" r="2" />
                   </pattern>
                   <rect width="100" height="100" fill="url(#dots)" />
                 </svg>
              </div>
            </div>


            {/* --- RIGHT COLUMN: CONTENT --- */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-widest mb-6">
                <Leaf size={12} />
                <span>About Us</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a1a] mb-6 leading-tight">
                Where Ancient <span className="italic text-[#2F4F2F]">Vedas</span> Meet <br/> Modern <span className="italic text-[#2F4F2F]">Algorithms</span>.
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                AyuRithm isn't just a diet planner; it's a bridge between eras. We decode the 5,000-year-old science of Ayurveda using advanced Machine Learning to give you a health roadmap that is uniquely yours.
              </p>

              {/* Feature Cards */}
              <div className="space-y-6 mb-10">
                {/* Feature 1 */}
                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-green-50 p-3 rounded-full text-green-700 shrink-0">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-semibold text-gray-900">Prakriti Analysis</h4>
                    <p className="text-gray-500 text-sm mt-1">
                      We identify your unique body constitution (Vata, Pitta, Kapha) with clinical precision.
                    </p>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="flex items-start gap-4">
                   <div className="mt-1 bg-orange-50 p-3 rounded-full text-orange-700 shrink-0">
                    <Activity size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-semibold text-gray-900">Conflict Detection</h4>
                    <p className="text-gray-500 text-sm mt-1">
                      Our AI cross-references Ayurvedic herbs with your allopathic medications to ensure safety.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature 3 */}
                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-blue-50 p-3 rounded-full text-blue-700 shrink-0">
                    <Utensils size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-semibold text-gray-900">Personalised Diet plan</h4>
                    <p className="text-gray-500 text-sm mt-1">
A personalized nutrition guide that harmonizes your unique Prakriti with the fresh, seasonal ingredients of the Konkan region.                    </p>
                  </div>
                </div>

              {/* TRIGGER BUTTON */}
              <button 
                onClick={() => setIsModalOpen(true)}
                className="group flex items-center gap-3 text-[#2F4F2F] font-semibold border-b-2 border-[#2F4F2F] pb-1 hover:text-green-700 hover:border-green-700 transition-all cursor-pointer"
              >
                <span>Read Our Full Story</span>
                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </button>

            </div>

          </div>
        </div>
      </section>

      {/* Render the Modal */}
      <StoryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default AboutSection;
