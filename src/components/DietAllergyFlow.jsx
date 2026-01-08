import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { Leaf, AlertTriangle, Check, ArrowRight, ArrowLeft, Loader2, Sparkles } from 'lucide-react';

const DietAllergyFlow = ({ onComplete }) => {
  const [step, setStep] = useState(1); // 1 = Diet, 2 = Allergies
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [existingProfileId, setExistingProfileId] = useState(null);

  // --- STATE ---
  const [diet, setDiet] = useState('');
  const [allergies, setAllergies] = useState([]);
  const [customAllergyText, setCustomAllergyText] = useState('');
  const [noAllergies, setNoAllergies] = useState(false);

  // --- DATA OPTIONS ---
  const dietOptions = [
    { id: 'veg', label: 'Vegetarian', desc: 'No meat, fish, or eggs', icon: '🥬' },
    { id: 'lacto-veg', label: 'Lacto-Vegetarian', desc: 'Includes milk products', icon: '🥛' },
    { id: 'lacto-ovo', label: 'Lacto-Ovo-Vegetarian', desc: 'Includes milk & eggs', icon: '🥚' },
    { id: 'non-veg', label: 'Non-Vegetarian', desc: 'Includes meat, fish, eggs', icon: '🍗' },
  ];

  const allergyCategories = {
    "Major Global": [
      { id: 'Dairy', label: 'Dairy / Milk', note: "If selected, choose 'Vegetarian' (not Lacto)" },
      { id: 'Eggs', label: 'Eggs' },
      { id: 'Peanuts', label: 'Peanuts' },
      { id: 'Tree Nuts', label: 'Tree Nuts (Almonds, Walnuts)' },
      { id: 'Gluten', label: 'Gluten / Wheat' },
      { id: 'Soy', label: 'Soy' },
      { id: 'Fish', label: 'Fish' },
      { id: 'Shellfish', label: 'Shellfish' },
    ],
    "Indian & Regional": [
      { id: 'Legumes', label: 'Legumes (Dal/Pulses)' },
      { id: 'Chickpea', label: 'Chickpea (Chana)' },
      { id: 'Lentils', label: 'Lentils (Masoor)' },
      { id: 'Black Gram', label: 'Black Gram (Urad)' },
      { id: 'Rajma', label: 'Kidney Beans (Rajma)' },
      { id: 'Sesame', label: 'Sesame (Til)' },
      { id: 'Mustard', label: 'Mustard (Sarson)' },
      { id: 'Brinjal', label: 'Brinjal (Baingan)' },
    ]
  };

  // --- LOAD EXISTING DATA ---
  useEffect(() => {
    loadExistingData();
  }, []);

  const loadExistingData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('health_profiles')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') { // PGRST116 = no rows found
        console.error('Error loading health profile:', error);
      }

      if (data) {
        console.log('📊 Loading existing health profile:', data);
        setExistingProfileId(data.id);
        setDiet(data.diet_preference || '');
        
        const existingAllergies = data.allergies || [];
        if (existingAllergies.includes('None')) {
          setNoAllergies(true);
          setAllergies([]);
        } else {
          setAllergies(existingAllergies);
        }
        
        setCustomAllergyText(data.allergies_raw_text || '');
      }
    } catch (err) {
      console.error('Error in loadExistingData:', err);
    } finally {
      setInitialLoading(false);
    }
  };

  // --- HANDLERS ---
  const handleAllergyToggle = (id) => {
    if (noAllergies) setNoAllergies(false); // Uncheck "No Allergies" if a user picks one
    
    setAllergies(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleNoAllergies = () => {
    setNoAllergies(!noAllergies);
    if (!noAllergies) {
      setAllergies([]); // Clear manual selections
      setCustomAllergyText(''); // Clear text
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    let finalAllergies = [...allergies];

    // 1. AI EXTRACTION (If text exists)
    if (customAllergyText.trim().length > 0 && !noAllergies) {
      try {
        console.log('🧠 Sending text to AI for allergy extraction...');
        
        // Call Python Backend
        const response = await fetch('http://localhost:8000/extract_allergies', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: customAllergyText }),
        });
        
        if (!response.ok) {
          throw new Error('API request failed');
        }
        
        const data = await response.json();
        console.log('✅ AI Extraction Result:', data);
        
        // Merge extracted allergies into the list
        if (data.extracted_allergens && data.extracted_allergens.length > 0) {
          finalAllergies = [...finalAllergies, ...data.extracted_allergens];
          console.log('📝 Final allergies list:', finalAllergies);
        }
      } catch (err) {
        console.error("⚠️ AI Extraction failed, saving raw text instead:", err);
        // Fallback: Add raw text as single item
        finalAllergies.push(customAllergyText);
      }
    }

    // 2. SAVE TO SUPABASE (UPSERT: Insert or Update)
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        throw new Error('User not authenticated');
      }

      const payload = {
        user_id: user.id,
        diet_preference: diet,
        allergies: noAllergies ? ['None'] : finalAllergies,
        allergies_raw_text: customAllergyText || null
      };

      // If existing profile found, UPDATE it
      if (existingProfileId) {
        const { error } = await supabase
          .from('health_profiles')
          .update(payload)
          .eq('id', existingProfileId);

        if (error) throw error;
        console.log('✅ Diet & Allergy data updated successfully');
      } else {
        // Otherwise, INSERT new record
        const { error } = await supabase
          .from('health_profiles')
          .insert([payload]);

        if (error) throw error;
        console.log('✅ Diet & Allergy data saved successfully');
      }
      
      // Navigate to profile page after completion
      window.location.href = '/profile';
      
    } catch (error) {
      console.error('Error saving data:', error);
      alert("Error saving data: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  // --- RENDERERS ---

  // STEP 1: DIET PREFERENCE
  if (initialLoading) {
    return (
      <div className="min-h-screen bg-[#FFFBF2] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="animate-spin text-[#2F4F2F]" size={40} />
          <p className="text-gray-600">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="min-h-screen bg-[#FFFBF2] flex items-center justify-center p-6">
        <div className="bg-white w-full max-w-2xl rounded-[2.5rem] p-8 md:p-12 shadow-xl relative overflow-hidden">
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-full translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-orange-50 rounded-full -translate-x-1/2 translate-y-1/2"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-green-100 text-[#2F4F2F] font-bold px-3 py-1 rounded-full text-xs uppercase tracking-wide">
                Step 1 of 2
              </span>
              <Leaf size={20} className="text-green-600" />
            </div>
            
            <h2 className="text-3xl md:text-4xl font-serif text-[#2F4F2F] mb-3">
              Fueling Your Body
            </h2>
            
            <p className="text-gray-600 mb-8">
              Select your dietary preference to personalize your recommendations.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {dietOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setDiet(opt.id)}
                  className={`relative p-6 text-left rounded-2xl border-2 transition-all duration-300 ${
                    diet === opt.id 
                      ? 'border-[#2F4F2F] bg-green-50 shadow-md transform scale-[1.02]' 
                      : 'border-gray-100 hover:border-green-200 hover:bg-white hover:shadow-sm'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{opt.icon}</span>
                      <span className={`text-lg font-bold ${diet === opt.id ? 'text-[#2F4F2F]' : 'text-gray-700'}`}>
                        {opt.label}
                      </span>
                    </div>
                    {diet === opt.id && (
                      <div className="w-6 h-6 bg-[#2F4F2F] rounded-full flex items-center justify-center">
                        <Check size={16} className="text-white" />
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 ml-12">{opt.desc}</p>
                </button>
              ))}
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!diet}
              className="w-full bg-[#2F4F2F] text-white py-4 rounded-xl font-bold shadow-lg hover:bg-[#1a2e1a] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex justify-center items-center gap-2"
            >
              <span>Next: Allergies</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // STEP 2: ALLERGIES
  return (
    <div className="min-h-screen bg-[#FFFBF2] flex items-center justify-center p-6 py-12">
      <div className="bg-white w-full max-w-3xl rounded-[2.5rem] p-8 md:p-12 shadow-xl relative overflow-hidden">
        
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-full translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-orange-100 text-orange-700 font-bold px-3 py-1 rounded-full text-xs uppercase tracking-wide">
              Step 2 of 2
            </span>
            <AlertTriangle size={20} className="text-orange-600" />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-serif text-[#2F4F2F] mb-3">
            Known Allergens
          </h2>
          
          <p className="text-gray-600 mb-8">
            Select anything that triggers a reaction. This helps us avoid recommending foods that may harm you.
          </p>

          <div className="space-y-8 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
            
            {/* CATEGORY 1: GLOBAL */}
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <AlertTriangle size={14} /> Major Global Allergens
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {allergyCategories["Major Global"].map((item) => (
                  <label 
                    key={item.id} 
                    className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      allergies.includes(item.id) 
                        ? 'border-orange-300 bg-orange-50 shadow-sm' 
                        : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <input 
                      type="checkbox" 
                      className="mt-1 w-5 h-5 text-orange-500 focus:ring-orange-500 rounded"
                      checked={allergies.includes(item.id)}
                      onChange={() => handleAllergyToggle(item.id)}
                      disabled={noAllergies}
                    />
                    <div className="flex-1">
                      <span className="font-medium text-gray-800 block">{item.label}</span>
                      {item.note && (
                        <span className="text-xs text-orange-600 font-medium mt-1 block bg-white/70 px-2 py-1 rounded">
                          ⚠️ {item.note}
                        </span>
                      )}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* CATEGORY 2: REGIONAL */}
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">
                Indian & Regional Allergens
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {allergyCategories["Indian & Regional"].map((item) => (
                  <label 
                    key={item.id} 
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      allergies.includes(item.id) 
                        ? 'border-orange-300 bg-orange-50 shadow-sm' 
                        : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <input 
                      type="checkbox" 
                      className="w-5 h-5 text-orange-500 focus:ring-orange-500 rounded"
                      checked={allergies.includes(item.id)}
                      onChange={() => handleAllergyToggle(item.id)}
                      disabled={noAllergies}
                    />
                    <span className="font-medium text-gray-800">{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* OTHER / FREE TEXT */}
            <div className="pt-4 border-t border-gray-200">
              <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                <Sparkles size={16} className="text-purple-500" />
                Other allergy not listed?
              </label>
              <textarea
                value={customAllergyText}
                onChange={(e) => {
                  setCustomAllergyText(e.target.value);
                  if(e.target.value.length > 0 && noAllergies) setNoAllergies(false);
                }}
                disabled={noAllergies}
                placeholder="e.g., Strawberries, Red Wine, Tomatoes..."
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-[#2F4F2F] focus:ring-2 focus:ring-[#2F4F2F]/20 bg-gray-50 min-h-[100px] transition-all disabled:opacity-50"
              />
              {customAllergyText.length > 0 && !noAllergies && (
                <div className="mt-3 p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
                  <p className="text-xs text-purple-700 flex items-center gap-2">
                    <Sparkles size={14} className="text-purple-500" />
                    <strong>AI will analyze this input</strong> and extract food items automatically.
                  </p>
                </div>
              )}
            </div>

            {/* NO ALLERGIES TOGGLE */}
            <div 
              onClick={handleNoAllergies}
              className={`flex items-center gap-4 p-5 rounded-xl border-2 cursor-pointer transition-all ${
                 noAllergies 
                   ? 'border-green-500 bg-green-50 shadow-sm' 
                   : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                noAllergies 
                  ? 'border-green-600 bg-green-600' 
                  : 'border-gray-300'
              }`}>
                {noAllergies && <Check size={16} className="text-white" />}
              </div>
              <span className={`font-bold transition-colors ${
                noAllergies ? 'text-green-800' : 'text-gray-600'
              }`}>
                I do not have any known food allergies.
              </span>
            </div>

          </div>

          {/* FOOTER ACTIONS */}
          <div className="mt-8 flex gap-4">
            <button 
              onClick={() => setStep(1)}
              disabled={loading}
              className="px-6 py-4 rounded-xl font-bold text-gray-600 hover:bg-gray-100 transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              <ArrowLeft size={18} />
              <span>Back</span>
            </button>
            
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex-1 bg-[#2F4F2F] text-white py-4 rounded-xl font-bold shadow-lg hover:bg-[#1a2e1a] transition-all flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <span>Save & Continue</span>
                  <Check size={20} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DietAllergyFlow;
