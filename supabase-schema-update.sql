-- Run this SQL in your Supabase SQL Editor
-- to update the profiles table with Prakriti test fields

-- Add new columns to profiles table
ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS location_lat DECIMAL(10, 8),
ADD COLUMN IF NOT EXISTS location_long DECIMAL(11, 8),
ADD COLUMN IF NOT EXISTS last_login_date DATE,
ADD COLUMN IF NOT EXISTS prakriti_primary TEXT,
ADD COLUMN IF NOT EXISTS prakriti_secondary TEXT,
ADD COLUMN IF NOT EXISTS prakriti_scores JSONB,
ADD COLUMN IF NOT EXISTS prakriti_updated_at TIMESTAMP WITH TIME ZONE;

-- Add comments for documentation
COMMENT ON COLUMN profiles.prakriti_scores IS 'Stores JSON object with keys: v, p, k (Vata, Pitta, Kapha percentages)';
COMMENT ON COLUMN profiles.prakriti_updated_at IS 'Timestamp when user last completed/updated their Prakriti test';

-- Example of what prakriti_scores will look like:
-- { "v": 40, "p": 35, "k": 25 }

-- ================================================================
-- NEW: Health Profiles Table for Diet & Allergy Information
-- ================================================================

-- Create health_profiles table
CREATE TABLE IF NOT EXISTS public.health_profiles (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  
  -- Diet & Allergy Fields
  diet_preference TEXT,
  allergies TEXT[], -- Array of strings e.g. ["Peanuts", "Soy", "Dairy"]
  allergies_raw_text TEXT, -- Raw input for debugging/future training
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Add comments
COMMENT ON TABLE public.health_profiles IS 'Stores user dietary preferences and allergy information';
COMMENT ON COLUMN public.health_profiles.diet_preference IS 'User diet type: veg, lacto-veg, lacto-ovo, non-veg';
COMMENT ON COLUMN public.health_profiles.allergies IS 'Array of allergen names extracted from user input';
COMMENT ON COLUMN public.health_profiles.allergies_raw_text IS 'Original free-form text entered by user';

-- Row Level Security (RLS) Policies
ALTER TABLE public.health_profiles ENABLE ROW LEVEL SECURITY;

-- Policy: Users can insert their own health profile
CREATE POLICY "Users can insert their own health profile" 
  ON public.health_profiles 
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can view their own health profile
CREATE POLICY "Users can view their own health profile" 
  ON public.health_profiles 
  FOR SELECT 
  USING (auth.uid() = user_id);

-- Policy: Users can update their own health profile
CREATE POLICY "Users can update their own health profile" 
  ON public.health_profiles 
  FOR UPDATE 
  USING (auth.uid() = user_id);

-- Index for faster lookups
CREATE INDEX IF NOT EXISTS health_profiles_user_id_idx 
  ON public.health_profiles(user_id);

-- Trigger to update 'updated_at' timestamp
CREATE OR REPLACE FUNCTION update_health_profiles_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER health_profiles_updated_at_trigger
  BEFORE UPDATE ON public.health_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_health_profiles_updated_at();
