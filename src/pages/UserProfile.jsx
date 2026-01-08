import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { User, Mail, Calendar, MapPin, Leaf, LogOut, Edit2, Save, X, Wind, Flame, Droplets } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const UserProfile = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [healthProfile, setHealthProfile] = useState(null);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      // Get user
      const { data: { user: authUser }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !authUser) {
        navigate('/');
        return;
      }

      setUser(authUser);

      // Get profile data
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .single();

      setProfile(profileData);

      // Get health profile
      const { data: healthData } = await supabase
        .from('health_profiles')
        .select('*')
        .eq('user_id', authUser.id)
        .single();

      setHealthProfile(healthData);

    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      navigate('/');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const getDoshaIcon = (dosha) => {
    if (dosha === 'Vata') return <Wind size={24} className="text-blue-500" />;
    if (dosha === 'Pitta') return <Flame size={24} className="text-orange-500" />;
    return <Droplets size={24} className="text-green-500" />;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not set';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFFBF2] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#2F4F2F] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFBF2] py-12 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl mb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-full translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#2F4F2F] to-[#1a2e1a] rounded-full flex items-center justify-center shadow-lg">
                <User size={32} className="text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-serif text-[#2F4F2F]">My Profile</h1>
                <p className="text-gray-500 text-sm">Manage your health information</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => navigate('/')}
                className="px-4 py-2 rounded-xl border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <span>Home</span>
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition-colors flex items-center gap-2 font-medium"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>

        {/* Account Information */}
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl mb-6">
          <h2 className="text-2xl font-serif text-[#2F4F2F] mb-6 flex items-center gap-2">
            <Mail size={24} />
            Account Information
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm text-gray-500 uppercase tracking-wide block mb-2">Email</label>
              <p className="text-lg text-gray-800">{user?.email}</p>
            </div>
            
            <div>
              <label className="text-sm text-gray-500 uppercase tracking-wide block mb-2">Member Since</label>
              <p className="text-lg text-gray-800">{formatDate(user?.created_at)}</p>
            </div>
            
            {profile?.last_login_date && (
              <div>
                <label className="text-sm text-gray-500 uppercase tracking-wide block mb-2">Last Login</label>
                <p className="text-lg text-gray-800 flex items-center gap-2">
                  <Calendar size={18} className="text-gray-400" />
                  {formatDate(profile.last_login_date)}
                </p>
              </div>
            )}
            
            {(profile?.location_lat && profile?.location_long) && (
              <div>
                <label className="text-sm text-gray-500 uppercase tracking-wide block mb-2">Location</label>
                <p className="text-lg text-gray-800 flex items-center gap-2">
                  <MapPin size={18} className="text-gray-400" />
                  {profile.location_lat.toFixed(2)}°, {profile.location_long.toFixed(2)}°
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Prakriti Results */}
        {profile?.prakriti_primary ? (
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl mb-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-serif text-[#2F4F2F] flex items-center gap-2">
                <Leaf size={24} />
                Your Prakriti
              </h2>
              <button
                onClick={() => navigate('/prakriti-test')}
                className="text-sm text-[#E07A5F] hover:text-[#c96a50] flex items-center gap-1"
              >
                <Edit2 size={14} />
                Retake Test
              </button>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-2xl mb-4">
              <div className="flex items-center gap-4 mb-4">
                {getDoshaIcon(profile.prakriti_primary)}
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Primary Dosha</p>
                  <p className="text-3xl font-serif text-[#2F4F2F] font-bold">{profile.prakriti_primary}</p>
                </div>
              </div>
              
              {profile.prakriti_secondary && (
                <div className="flex items-center gap-4 pb-4 border-b border-green-200">
                  {getDoshaIcon(profile.prakriti_secondary)}
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Secondary Dosha</p>
                    <p className="text-xl font-serif text-gray-700">{profile.prakriti_secondary}</p>
                  </div>
                </div>
              )}

              {profile.prakriti_scores && (
                <div className="space-y-3 mt-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">Vata</span>
                      <span className="text-gray-600">{profile.prakriti_scores.v}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500" style={{ width: `${profile.prakriti_scores.v}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">Pitta</span>
                      <span className="text-gray-600">{profile.prakriti_scores.p}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-500" style={{ width: `${profile.prakriti_scores.p}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">Kapha</span>
                      <span className="text-gray-600">{profile.prakriti_scores.k}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500" style={{ width: `${profile.prakriti_scores.k}%` }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {profile.prakriti_updated_at && (
              <p className="text-xs text-gray-400">
                Last updated: {formatDate(profile.prakriti_updated_at)}
              </p>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl mb-6 text-center">
            <Leaf size={48} className="text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-serif text-gray-600 mb-2">No Prakriti Results Yet</h3>
            <p className="text-gray-500 mb-6">Take the test to discover your Ayurvedic constitution</p>
            <button
              onClick={() => navigate('/prakriti-test')}
              className="bg-[#2F4F2F] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#1a2e1a] transition-all"
            >
              Take Prakriti Test
            </button>
          </div>
        )}

        {/* Diet & Allergies */}
        {healthProfile ? (
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-serif text-[#2F4F2F]">Diet & Allergies</h2>
              <button
                onClick={() => navigate('/diet-allergy')}
                className="flex items-center gap-2 px-4 py-2 bg-[#2F4F2F] text-white rounded-lg hover:bg-[#1a2e1a] transition-colors text-sm font-medium"
              >
                <Edit2 size={16} />
                Edit
              </button>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="text-sm text-gray-500 uppercase tracking-wide block mb-2">Dietary Preference</label>
                <div className="bg-green-50 px-4 py-3 rounded-xl inline-block">
                  <p className="text-lg text-[#2F4F2F] font-medium capitalize">
                    {healthProfile.diet_preference?.replace('-', ' ')}
                  </p>
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-500 uppercase tracking-wide block mb-3">Food Allergies</label>
                {healthProfile.allergies && healthProfile.allergies.length > 0 && healthProfile.allergies[0] !== 'None' ? (
                  <div className="flex flex-wrap gap-2">
                    {healthProfile.allergies.map((allergy, index) => (
                      <span
                        key={index}
                        className="bg-orange-50 text-orange-700 px-4 py-2 rounded-full text-sm font-medium border border-orange-200"
                      >
                        {allergy}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 italic">No known allergies</p>
                )}
              </div>

              {healthProfile.created_at && (
                <p className="text-xs text-gray-400 pt-4 border-t">
                  Saved on: {formatDate(healthProfile.created_at)}
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl text-center">
            <div className="text-6xl mb-4">🥗</div>
            <h3 className="text-xl font-serif text-gray-600 mb-2">No Diet Information Yet</h3>
            <p className="text-gray-500 mb-6">Complete your health profile to get personalized recommendations</p>
            <button
              onClick={() => navigate('/diet-allergy')}
              className="bg-[#E07A5F] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#c96a50] transition-all"
            >
              Complete Health Profile
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default UserProfile;
