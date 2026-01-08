import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { MapPin, Calendar, ArrowRight, Loader2, AlertCircle, Sparkles, Wind, Flame, Droplets, Brain } from 'lucide-react';
import { coreQuestions, tieBreakers, doshaInfo } from '../data/questions';
import { getDoshaPredictor } from '../ml/doshaModel';
import DietAllergyFlow from '../components/DietAllergyFlow';

const PrakritiTest = () => {
  // --- STATE ---
  const [step, setStep] = useState('loading'); // loading -> permission -> quiz -> tiebreaker -> result -> existing -> dietAllergy
  const [loading, setLoading] = useState(false);
  const [mlModelReady, setMlModelReady] = useState(false);
  const [error, setError] = useState(null);
  const [existingPrakriti, setExistingPrakriti] = useState(null);
  const [showDietAllergy, setShowDietAllergy] = useState(false);
  
  // Data State
  const [answers, setAnswers] = useState({}); // Stores { questionId: value }
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  
  // Tie Breaker State
  const [tieBreakerMode, setTieBreakerMode] = useState(null); // 'VP', 'PK', 'VK'
  const [tieBreakerQuestions, setTieBreakerQuestions] = useState([]);
  
  // Results
  const [results, setResults] = useState(null);

  // --- CHECK FOR EXISTING PRAKRITI ---
  useEffect(() => {
    const checkExistingPrakriti = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        
        if (user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('prakriti_primary, prakriti_secondary, prakriti_scores')
            .eq('id', user.id)
            .single();
          
          if (profile && profile.prakriti_primary) {
            // User has already taken the test
            setExistingPrakriti({
              primary: profile.prakriti_primary,
              secondary: profile.prakriti_secondary,
              scores: profile.prakriti_scores
            });
            setStep('existing');
          } else {
            // First time taking the test
            setStep('permission');
          }
        } else {
          setStep('permission');
        }
      } catch (error) {
        console.error('Error checking prakriti:', error);
        setStep('permission');
      }
    };
    
    checkExistingPrakriti();
  }, []);

  // --- INITIALIZE ML MODEL ---
  useEffect(() => {
    const initModel = async () => {
      try {
        console.log('🧠 Initializing AI Model for Dosha Prediction...');
        const predictor = getDoshaPredictor();
        await predictor.createAndTrainModel();
        setMlModelReady(true);
        console.log('✅ AI Model Ready!');
      } catch (error) {
        console.error('Failed to initialize ML model:', error);
      }
    };
    initModel();
  }, []);

  // --- STEP 1: PERMISSIONS ---
  const requestPermissions = () => {
    setLoading(true);
    
    // 1. Get System Date
    const today = new Date().toISOString().split('T')[0];

    // 2. Get Location
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          
          // SAVE TO SUPABASE IMMEDIATELY
          try {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
              await supabase.from('profiles').update({
                location_lat: latitude,
                location_long: longitude,
                last_login_date: today
              }).eq('id', user.id);
            }
          } catch (error) {
            console.error('Error saving location:', error);
          }

          setLoading(false);
          setStep('quiz');
        },
        (error) => {
          console.error("Location denied", error);
          setLoading(false);
          setStep('quiz'); // Proceed anyway
        }
      );
    } else {
      setLoading(false);
      setStep('quiz');
    }
  };

  // --- STEP 2: CORE QUIZ LOGIC ---
  const handleAnswer = (value) => {
    // Save answer
    const activeQuestions = step === 'quiz' ? coreQuestions : tieBreakerQuestions;
    const currentQ = activeQuestions[currentQuestionIndex];
    setAnswers(prev => ({ ...prev, [currentQ.id]: value }));

    // Move to next
    if (currentQuestionIndex < activeQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // End of section
      if (step === 'quiz') {
        analyzeCoreResults();
      } else {
        finalizeResults();
      }
    }
  };

  // --- STEP 3: ANALYZE RESULTS USING ML MODEL ---
  const analyzeCoreResults = async () => {
    setLoading(true);

    try {
      // Get ML predictor instance
      const predictor = getDoshaPredictor();
      
      // Use neural network for prediction
      const prediction = await predictor.predict(answers);
      
      console.log('🧠 ML Prediction:', prediction);
      
      // Extract percentages from ML model
      const vPct = prediction.vata;
      const pPct = prediction.pitta;
      const kPct = prediction.kapha;

      // Sort to find Top 2
      const sorted = [
        { type: 'Vata', val: vPct, code: 0 },
        { type: 'Pitta', val: pPct, code: 1 },
        { type: 'Kapha', val: kPct, code: 2 }
      ].sort((a, b) => b.val - a.val);
      const primary = sorted[0];
      const secondary = sorted[1];
      const diff = primary.val - secondary.val;

      // TIE BREAKER CHECK (Threshold < 15%)
      if (diff < 15) {
        const pair = [primary.code, secondary.code].sort().join('');
        
        let mode = '';
        if (pair === '01') mode = 'VP';
        else if (pair === '12') mode = 'PK';
        else if (pair === '02') mode = 'VK';

        if (tieBreakers[mode]) {
          setTieBreakerMode(mode);
          setTieBreakerQuestions(tieBreakers[mode]);
          setCurrentQuestionIndex(0);
          setStep('tiebreaker');
          setLoading(false);
          return;
        }
      }

      // No tie breaker needed - use ML prediction
      finalizeResults(
        { v: vPct, p: pPct, k: kPct }, 
        primary.type, 
        secondary.type,
        prediction.confidence
      );
    } catch (error) {
      console.error('ML Prediction Error:', error);
      setError('Failed to analyze results. Please try again.');
      setLoading(false);
    }
  };

  // --- STEP 4: SAVE FINAL PREDICTION ---
  const finalizeResults = async (scoreOverride = null, primaryOverride = null, secondaryOverride = null, confidence = null) => {
    setLoading(true);

    // Recalculate if coming from tie-breaker using ML
    let finalScores = scoreOverride;
    let primaryDosha = primaryOverride;
    let secondaryDosha = secondaryOverride;
    let mlConfidence = confidence;

    if (!scoreOverride) {
      try {
        // Use ML model for final prediction with tie-breaker answers
        const predictor = getDoshaPredictor();
        const prediction = await predictor.predict(answers);
        
        finalScores = { v: prediction.vata, p: prediction.pitta, k: prediction.kapha };
        primaryDosha = prediction.primary;
        secondaryDosha = prediction.secondary;
        mlConfidence = prediction.confidence;
        
        console.log('🧠 Final ML Prediction:', prediction);
      } catch (error) {
        console.error('Final prediction error:', error);
        // Fallback to simple calculation
        let scores = { 0: 0, 1: 0, 2: 0 };
        
        Object.values(answers).forEach(val => {
          scores[val] = (scores[val] || 0) + 1;
        });

        const total = Object.keys(answers).length;
        const vPct = Math.round((scores[0] / total) * 100);
        const pPct = Math.round((scores[1] / total) * 100);
        const kPct = Math.round((scores[2] / total) * 100);

        finalScores = { v: vPct, p: pPct, k: kPct };

        const sorted = [
          { type: 'Vata', val: vPct },
          { type: 'Pitta', val: pPct },
          { type: 'Kapha', val: kPct }
        ].sort((a, b) => b.val - a.val);

        primaryDosha = sorted[0].type;
        secondaryDosha = sorted[1].type;
      }
    }

    // Save to Supabase (update with timestamp)
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        await supabase.from('profiles').update({
          prakriti_primary: primaryDosha,
          prakriti_secondary: secondaryDosha,
          prakriti_scores: finalScores,
          prakriti_updated_at: new Date().toISOString()
        }).eq('id', user.id);

        console.log('✅ Prakriti results saved to database');
      }
    } catch (error) {
      console.error('Error saving results:', error);
    }

    setResults({
      primary: primaryDosha,
      secondary: secondaryDosha,
      scores: finalScores
    });
    
    setStep('result');
    setLoading(false);
  };

  // --- RENDERERS ---

  // Show Diet & Allergy Flow if completed Prakriti test
  if (showDietAllergy) {
    return (
      <DietAllergyFlow 
        onComplete={() => {
          // Navigate to home after completing diet & allergy
          window.location.href = '/';
        }}
      />
    );
  }

  // Loading Screen
  if (step === 'loading') {
    return (
      <div className="min-h-screen bg-[#FFFBF2] flex items-center justify-center p-6">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-[#2F4F2F] animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your profile...</p>
        </div>
      </div>
    );
  }

  // Existing Prakriti Results
  if (step === 'existing' && existingPrakriti) {
    const getDoshaIcon = (dosha) => {
      if (dosha === 'Vata') return <Wind size={24} className="text-blue-500" />;
      if (dosha === 'Pitta') return <Flame size={24} className="text-orange-500" />;
      return <Droplets size={24} className="text-green-500" />;
    };

    return (
      <div className="min-h-screen bg-[#FFFBF2] flex items-center justify-center p-6">
        <div className="bg-white max-w-lg w-full rounded-[2.5rem] p-10 shadow-2xl text-center relative overflow-hidden">
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-full translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-orange-50 rounded-full -translate-x-1/2 translate-y-1/2"></div>
          
          <div className="relative z-10">
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full mx-auto mb-6 flex items-center justify-center shadow-xl">
              {getDoshaIcon(existingPrakriti.primary)}
            </div>
            
            <h2 className="font-serif text-3xl text-[#2F4F2F] mb-3">
              Your Prakriti Profile
            </h2>
            
            <p className="text-gray-600 mb-8">
              You've already completed the Prakriti Test. Here are your results:
            </p>

            {/* Results Summary */}
            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-2xl mb-6 text-left">
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-green-200">
                {getDoshaIcon(existingPrakriti.primary)}
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Primary Dosha</p>
                  <p className="text-2xl font-serif text-[#2F4F2F] font-bold">{existingPrakriti.primary}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 mb-4">
                {getDoshaIcon(existingPrakriti.secondary)}
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Secondary Dosha</p>
                  <p className="text-lg font-serif text-gray-700">{existingPrakriti.secondary}</p>
                </div>
              </div>

              {/* Dosha Scores */}
              <div className="space-y-3 mt-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">Vata</span>
                    <span className="text-gray-600">{existingPrakriti.scores.v}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500" style={{ width: `${existingPrakriti.scores.v}%` }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">Pitta</span>
                    <span className="text-gray-600">{existingPrakriti.scores.p}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-500" style={{ width: `${existingPrakriti.scores.p}%` }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">Kapha</span>
                    <span className="text-gray-600">{existingPrakriti.scores.k}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500" style={{ width: `${existingPrakriti.scores.k}%` }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 p-4 rounded-xl mb-6 text-left">
              <p className="text-sm text-gray-700">
                <strong className="text-[#2F4F2F]">Note:</strong> Your Prakriti is generally stable throughout your life. 
                Only retake the test if you feel significant changes in your physical, mental, behavioral, or psychological nature.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button 
                onClick={() => {
                  setStep('permission');
                  setAnswers({});
                  setCurrentQuestionIndex(0);
                  setResults(null);
                }}
                className="w-full bg-[#E07A5F] text-white py-4 rounded-xl font-bold hover:bg-[#c96a50] transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <Brain size={20} />
                <span>Retake Prakriti Test</span>
              </button>
              
              <button 
                onClick={() => window.location.href = '/'}
                className="w-full bg-white border-2 border-[#2F4F2F] text-[#2F4F2F] py-4 rounded-xl font-bold hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
              >
                <span>View Recommendations</span>
                <Sparkles size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'permission') {
    return (
      <div className="min-h-screen bg-[#FFFBF2] flex items-center justify-center p-6">
        <div className="bg-white max-w-lg w-full rounded-[2.5rem] p-10 shadow-2xl text-center relative overflow-hidden">
          
          {/* AI Model Badge */}
          {mlModelReady && (
            <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 animate-pulse shadow-lg z-20">
              <Brain size={14} />
              <span>AI Powered</span>
            </div>
          )}
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50"></div>
          
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10">
            <MapPin size={32} className="text-[#2F4F2F]" />
          </div>
          
          <h2 className="text-3xl font-serif text-[#1a1a1a] mb-4">Sync with Nature</h2>
          
          <p className="text-gray-500 mb-8 leading-relaxed">
            Ayurveda changes with the seasons (<strong>Ritu</strong>). To give you accurate food suggestions, we need your <strong>Location</strong> and <strong>Current Date</strong>.
          </p>
          
          <div className="bg-orange-50 p-4 rounded-xl mb-8 text-left">
            <div className="flex items-start gap-3 text-sm text-gray-600">
              <Calendar size={20} className="text-orange-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-gray-800 mb-1">Why we need this:</p>
                <p className="text-xs leading-relaxed">Your ideal diet changes based on local climate and seasonal patterns. This helps us recommend foods that balance your Dosha.</p>
              </div>
            </div>
          </div>
          
          <button 
            onClick={requestPermissions}
            disabled={loading}
            className="w-full bg-[#2F4F2F] text-white py-4 rounded-xl font-bold hover:bg-[#1a2e1a] transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            {loading ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              <>
                <span>Allow Access & Start Test</span>
                <ArrowRight size={20} />
              </>
            )}
          </button>
          
          <button 
            onClick={() => setStep('quiz')}
            className="mt-4 text-sm text-gray-400 hover:text-gray-600 transition-colors"
          >
            Skip (Not Recommended)
          </button>
        </div>
      </div>
    );
  }

  if (step === 'result' && results) {
    const DoshaIcon = results.primary === 'Vata' ? Wind : results.primary === 'Pitta' ? Flame : Droplets;
    const doshaColor = results.primary === 'Vata' ? 'blue' : results.primary === 'Pitta' ? 'orange' : 'green';
    
    return (
      <div className="min-h-screen bg-[#FFFBF2] flex items-center justify-center p-6">
        <div className="bg-white max-w-2xl w-full rounded-[2.5rem] p-10 md:p-12 shadow-2xl text-center relative overflow-hidden">
          
          {/* AI Model Badge */}
          <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-lg z-20">
            <Brain size={14} />
            <span>AI Predicted</span>
          </div>
          
          {/* Decorative Background */}
          <div className={`absolute top-0 left-0 w-64 h-64 bg-${doshaColor}-100 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-20`}></div>
          
          <div className={`bg-${doshaColor}-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10`}>
            <DoshaIcon size={40} className={`text-${doshaColor}-700`} />
          </div>
          
          <span className="text-xs text-gray-400 font-bold tracking-widest uppercase mb-2 block">Your Prakriti</span>
          <h1 className="text-5xl font-serif text-[#2F4F2F] mb-2">{results.primary}</h1>
          <p className="text-gray-500 mb-8">with {results.secondary} influence</p>
          
          {/* Score Breakdown */}
          <div className="bg-[#FFFBF2] p-6 rounded-2xl mb-8">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-4 font-bold">Dosha Distribution</p>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium">Vata</span>
                  <span className="text-gray-600">{results.scores.v}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500" style={{ width: `${results.scores.v}%` }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium">Pitta</span>
                  <span className="text-gray-600">{results.scores.p}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500" style={{ width: `${results.scores.p}%` }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium">Kapha</span>
                  <span className="text-gray-600">{results.scores.k}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500" style={{ width: `${results.scores.k}%` }}></div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Dosha Info */}
          <div className="text-left bg-green-50 p-6 rounded-2xl mb-8">
            <h3 className="font-serif text-xl text-[#2F4F2F] mb-3">About {results.primary}</h3>
            <p className="text-sm text-gray-600 mb-2">
              <strong>Element:</strong> {doshaInfo[results.primary].element}
            </p>
            <p className="text-sm text-gray-600 mb-2">
              <strong>Qualities:</strong> {doshaInfo[results.primary].qualities}
            </p>
            <p className="text-sm text-gray-600">
              <strong>Traits:</strong> {doshaInfo[results.primary].characteristics}
            </p>
          </div>
          
          <button 
            onClick={() => setShowDietAllergy(true)}
            className="w-full bg-[#2F4F2F] text-white py-4 rounded-xl font-bold hover:bg-[#1a2e1a] transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            <span>Continue to Diet & Allergies</span>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    );
  }

  // --- QUIZ UI (Shared for Quiz & Tiebreaker) ---
  const activeQuestions = step === 'quiz' ? coreQuestions : tieBreakerQuestions;
  const currentQ = activeQuestions[currentQuestionIndex];
  const totalQuestions = activeQuestions.length;

  return (
    <div className="min-h-screen bg-[#FFFBF2] flex flex-col items-center pt-20 px-6 pb-12">
      
      {/* Progress Bar */}
      <div className="w-full max-w-xl mb-4">
        <div className="flex justify-between text-xs text-gray-400 mb-2">
          <span>Progress</span>
          <span>{currentQuestionIndex + 1} of {totalQuestions}</span>
        </div>
        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-[#E07A5F] h-full transition-all duration-500"
            style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Tie Breaker Alert Badge */}
      {step === 'tiebreaker' && (
        <div className="mb-6 flex items-center gap-2 bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-bold animate-pulse">
          <AlertCircle size={16} />
          <span>Refining Result: {tieBreakerMode} Analysis</span>
        </div>
      )}

      {/* Question Card */}
      <div className="bg-white w-full max-w-xl rounded-[2.5rem] shadow-xl p-8 md:p-12 relative overflow-hidden">
        
        {/* Decorative Element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-full translate-x-1/2 -translate-y-1/2"></div>
        
        <span className="text-gray-400 text-sm font-bold tracking-widest uppercase mb-4 block relative z-10">
          {step === 'tiebreaker' ? 'Refinement' : 'Question'} {currentQuestionIndex + 1}
        </span>
        
        <h2 className="text-3xl font-serif text-[#1a1a1a] mb-8 leading-tight relative z-10">
          {currentQ.text}
        </h2>

        <div className="space-y-4 relative z-10">
          {currentQ.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(opt.value)}
              className="w-full text-left p-5 rounded-xl border-2 border-gray-100 hover:border-[#2F4F2F] hover:bg-green-50 transition-all group flex items-center justify-between"
            >
              <span className="text-lg text-gray-700 font-medium group-hover:text-[#2F4F2F]">
                {opt.text}
              </span>
              <div className="w-6 h-6 rounded-full border-2 border-gray-300 group-hover:border-[#2F4F2F] flex items-center justify-center shrink-0">
                <div className="w-2.5 h-2.5 bg-[#2F4F2F] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Optional: Back Button */}
      {currentQuestionIndex > 0 && (
        <button 
          onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
          className="mt-6 text-gray-400 hover:text-gray-600 transition-colors text-sm"
        >
          ← Go Back
        </button>
      )}

    </div>
  );
};

export default PrakritiTest;
