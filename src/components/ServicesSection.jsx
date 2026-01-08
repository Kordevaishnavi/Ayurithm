import React from 'react';
import { ScanFace, Utensils, Activity, ArrowUpRight, Sparkles, Wind, Flame, Droplets } from 'lucide-react';

const ServiceCard = ({ icon: Icon, title, subtitle, features, color, accentColor, delay }) => (
  <div 
    className="group relative h-[420px] rounded-[2.5rem] p-8 overflow-hidden transition-all duration-500 hover:-translate-y-2"
    style={{ backgroundColor: color }} // Dynamic background color
  >
    {/* --- DECORATIVE BLOB BACKGROUND --- */}
    <div 
      className={`absolute top-[-50px] right-[-50px] w-48 h-48 rounded-full opacity-20 blur-3xl transition-transform duration-700 group-hover:scale-150 ${accentColor}`}
    ></div>

    {/* --- TOP SECTION (Icon & Title) --- */}
    <div className="relative z-10 flex flex-col h-full justify-between">
      
      <div>
        {/* Floating Icon Bubble */}
        <div className="bg-white/80 backdrop-blur-md w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm mb-6 transition-transform duration-500 group-hover:rotate-12">
          <Icon size={32} className="text-gray-800" />
        </div>
        
        <h3 className="text-3xl font-serif text-[#1a1a1a] mb-2">{title}</h3>
        <p className="text-gray-600 font-medium">{subtitle}</p>
      </div>

      {/* --- BOTTOM SECTION (Hidden Details that slide up) --- */}
      <div>
        {/* The Divider Line */}
        <div className="w-full h-[1px] bg-black/10 my-6"></div>

        {/* Feature List (Initially Hidden/Subtle) */}
        <ul className="space-y-3 mb-8 opacity-80">
          {features.map((item, idx) => (
            <li key={idx} className="flex items-center gap-3 text-sm font-medium text-gray-700">
              <div className="w-1.5 h-1.5 rounded-full bg-black/40"></div>
              {item}
            </li>
          ))}
        </ul>

        {/* The Action Button */}
        <button className="w-full py-4 rounded-xl bg-[#1a1a1a] text-white font-medium flex items-center justify-center gap-2 transition-all duration-300 group-hover:bg-white group-hover:text-black shadow-lg">
          <span>Explore</span>
          <ArrowUpRight size={18} />
        </button>
      </div>
    </div>
  </div>
);

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-[#FFFBF2] relative scroll-mt-20">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto px-8 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          
          <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a1a]">
            Holistic Services<span className="text-[#2F4F2F] italic">+</span>
          </h2>
        </div>
        <p className="max-w-md text-gray-500 text-lg leading-relaxed">
          More than just a diagnosis. We provide a complete ecosystem for your Ayurvedic journey.
        </p>
      </div>

      {/* --- CARDS GRID --- */}
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Diagnosis (Green Theme) */}
        <ServiceCard 
          icon={ScanFace}
          title="Prakriti Parikshan"
          subtitle="AI-Powered Prediction"
          color="#E8F3EA" // Very light green
          accentColor="bg-green-600"
          features={[
            "Understand your Physical, Behavioural and psychological Traits",
            "15-Point Questionnaire",
          ]}
        />

        {/* Card 2: Diet (Orange Theme) */}
        <ServiceCard 
          icon={Utensils}
          title="Ahara Plan"
          subtitle="Smart Diet Chart"
          color="#FFF4E6" // Very light orange
          accentColor="bg-orange-600"
          features={[
            "Ritu (Seasonal) Adjustments",
            "Allergy Conflict Checks",
            "Local Food Integration"
          ]}
        />

        {/* Card 3: Lifestyle (Blue/Purple Theme) */}
        <ServiceCard 
          icon={Activity}
          title="Dosha Imbalance Tracker"
          subtitle="Lifestyle & Yoga"
          color="#EEF2FF" // Very light blue
          accentColor="bg-indigo-500"
          features={[
            "Disorder warnings",
            "Alternative Diet suggestions"
          ]}
        />
      </div>

      {/* --- THE INFINITE MARQUEE STRIP --- */}
      <div className="mt-24 border-y border-black/5 bg-white/50 py-4 overflow-hidden relative">
        <div className="flex animate-marquee whitespace-nowrap gap-12 text-gray-400 font-serif text-2xl italic">
          
          {/* We repeat this block twice to create the infinite loop effect */}
          {[1, 2, 3, 4].map((i) => (
            <React.Fragment key={i}>
              <span className="flex items-center gap-4">
                <Wind size={20} className="text-blue-300" /> Vata
              </span>
              <span className="text-gray-300">•</span>
              
              <span className="flex items-center gap-4">
                <Flame size={20} className="text-orange-300" /> Pitta
              </span>
              <span className="text-gray-300">•</span>
              
              <span className="flex items-center gap-4">
                <Droplets size={20} className="text-green-300" /> Kapha
              </span>
              <span className="text-gray-300">•</span>
              
             
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
