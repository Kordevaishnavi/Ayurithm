import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';

const ContactFooter = () => {
  return (
    <footer id="contact" className="relative bg-[#FFFBF2] pt-24 scroll-mt-20">
      
      {/* --- FLOATING CONTACT CARD (The Bridge) --- */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 mb-[-6rem]">
        <div className="bg-[#E07A5F] rounded-[3rem] p-12 md:p-16 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left overflow-hidden relative">
          
          {/* Decorative Circles in background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-black opacity-5 rounded-full -translate-x-1/2 translate-y-1/2"></div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">
              Still have questions?
            </h2>
            <p className="text-orange-100 text-lg max-w-md">
              Our Ayurvedic experts are here to help you find your rhythm.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row gap-4">
             <button className="bg-white text-[#E07A5F] px-8 py-4 rounded-full font-bold shadow-lg hover:bg-orange-50 transition-colors flex items-center gap-2">
                <Mail size={20} />
                <span>Email Us</span>
             </button>
             <button className="bg-[#2F4F2F] text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-[#1a2e1a] transition-colors flex items-center gap-2">
                <Phone size={20} />
                <span>Book Call</span>
             </button>
          </div>
        </div>
      </div>


      {/* --- MAIN FOOTER BODY --- */}
      <div className="bg-[#263C28] text-[#E8F3EA] pt-32 pb-12 rounded-t-[4rem] relative mt-12">
        
        <div className="max-w-7xl mx-auto px-8">
          
          {/* Top Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Column 1: Brand */}
            <div className="space-y-6">
              <div>
                <h3 className="text-3xl font-serif font-bold tracking-wide text-white">AYURITHM</h3>
                <span className="text-xs text-green-300 tracking-[0.2em] uppercase">Tech meets Tradition</span>
              </div>
              <p className="text-green-100/60 leading-relaxed text-sm">
                Decoding 5,000 years of wisdom to give you a personalized health roadmap for the modern world.
              </p>
              
              {/* Socials */}
              <div className="flex gap-4 pt-2">
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                  <button key={i} className="bg-white/5 p-2 rounded-full hover:bg-[#E07A5F] hover:text-white transition-all">
                    <Icon size={18} />
                  </button>
                ))}
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="text-white font-serif text-xl mb-6">Explore</h4>
              <ul className="space-y-4 text-sm text-green-100/70">
                {['Our Story', 'Prakriti Quiz', 'Ayurvedic Diet', 'Yoga Plans', 'Experts'].map((item) => (
                  <li key={item}>
                    <button className="hover:text-[#E07A5F] hover:translate-x-1 inline-block transition-all duration-300">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact Info (Localized) */}
            <div>
              <h4 className="text-white font-serif text-xl mb-6">Visit Us</h4>
              <ul className="space-y-6 text-sm text-green-100/70">
                <li className="flex items-start gap-3">
                  <MapPin size={20} className="text-[#E07A5F] shrink-0" />
                  <span>
                    102, Green Valley Tech Park,<br/>
                    Madgaon, Goa 403601,<br/>
                    India.
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={20} className="text-[#E07A5F] shrink-0" />
                  <span>hello@ayurithm.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={20} className="text-[#E07A5F] shrink-0" />
                  <span>+91 98765 43210</span>
                </li>
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div>
              <h4 className="text-white font-serif text-xl mb-6">Join the Tribe</h4>
              <p className="text-xs text-green-100/60 mb-4">
                Get weekly tips on balancing your Doshas. No spam, just Sattva.
              </p>
              
              <div className="relative group">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 pr-12 text-sm text-white placeholder-green-200/30 focus:outline-none focus:border-[#E07A5F] focus:ring-1 focus:ring-[#E07A5F] transition-all"
                />
                <button className="absolute right-2 top-2 bg-[#E07A5F] p-1.5 rounded-lg text-white hover:scale-105 transition-transform">
                  <Send size={16} />
                </button>
              </div>
            </div>

          </div>

          {/* Divider */}
          <div className="w-full h-[1px] bg-white/10 mb-8"></div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-green-100/40 gap-4">
            <p>© 2026 AyuRithm. All rights reserved.</p>
            <div className="flex gap-8">
              <button className="hover:text-white transition-colors">Privacy Policy</button>
              <button className="hover:text-white transition-colors">Terms of Service</button>
              <button className="hover:text-white transition-colors">Cookie Settings</button>
            </div>
          </div>

        </div>

        {/* Big Background Watermark Text */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none select-none">
          <h1 className="text-[12rem] font-serif font-bold text-white/[0.02] text-center leading-none tracking-widest translate-y-1/2">
            NAMASTE
          </h1>
        </div>

      </div>
    </footer>
  );
};

export default ContactFooter;
