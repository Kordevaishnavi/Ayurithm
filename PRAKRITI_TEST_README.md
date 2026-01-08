# AyuRithm - Prakriti Test Feature

## 🎯 What's New

The Prakriti Test is a comprehensive assessment tool that identifies a user's Ayurvedic constitution (Dosha) using:

- **15 Core Questions** covering physical and mental characteristics
- **Location Permissions** for seasonal diet recommendations
- **AI-Powered Tie-Breaker Logic** for accurate results when scores are close
- **Result Persistence** in Supabase database

---

## 📂 Files Created

### Data & Pages
- `src/data/questions.js` - Question bank (15 core + tie-breaker sets)
- `src/pages/PrakritiTest.jsx` - Main quiz component

### Database
- `supabase-schema-update.sql` - SQL to add prakriti fields to profiles table

---

## 🚀 Setup Instructions

### 1. Update Supabase Database

Go to your Supabase Dashboard → SQL Editor and run:

```sql
-- Add prakriti fields to profiles table
ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS location_lat DECIMAL(10, 8),
ADD COLUMN IF NOT EXISTS location_long DECIMAL(11, 8),
ADD COLUMN IF NOT EXISTS last_login_date DATE,
ADD COLUMN IF NOT EXISTS prakriti_primary TEXT,
ADD COLUMN IF NOT EXISTS prakriti_secondary TEXT,
ADD COLUMN IF NOT EXISTS prakriti_scores JSONB;
```

### 2. Install Dependencies

```bash
npm install react-router-dom
```

### 3. Test the Flow

1. **Start dev server**: `npm start`
2. **Click "Get Started"** on landing page
3. **Sign up or Log in**
4. **You'll be redirected to** `/prakriti-test`
5. **Grant location permission** (or skip)
6. **Answer 15 questions**
7. **If results are close** (<15% difference), answer 5 tie-breaker questions
8. **View your Prakriti result** with dosha breakdown

---

## 🧠 How It Works

### Step 1: Permission Modal
- Requests geolocation (latitude, longitude)
- Gets current date for seasonal recommendations
- Saves to Supabase `profiles` table immediately

### Step 2: Core Quiz (15 Questions)
- Each question has 3 options mapped to Vata (0), Pitta (1), Kapha (2)
- Progress bar tracks completion
- Questions cover:
  - Physical traits (body, skin, hair, nails)
  - Digestive patterns
  - Mental/emotional characteristics
  - Sleep & activity levels

### Step 3: Tie-Breaker (If Needed)
- Triggered when top 2 doshas have <15% difference
- 3 scenarios:
  - **VP (Vata-Pitta)**: 5 questions
  - **PK (Pitta-Kapha)**: 5 questions
  - **VK (Vata-Kapha)**: 5 questions
- Refines the result for accuracy

### Step 4: Results
- Shows **Primary Dosha** (highest score)
- Shows **Secondary Dosha** (second-highest influence)
- Displays percentage breakdown (Vata, Pitta, Kapha)
- Includes dosha characteristics from `doshaInfo`
- Saves to Supabase:
  - `prakriti_primary`: e.g., "Vata"
  - `prakriti_secondary`: e.g., "Pitta"
  - `prakriti_scores`: JSON like `{"v": 45, "p": 35, "k": 20}`

---

## 🎨 UI Features

### Design Elements
- **Permission Modal**: Clean card with MapPin icon
- **Progress Bar**: Animated orange bar showing completion
- **Question Cards**: Large, rounded cards with hover effects
- **Radio Buttons**: Custom green styling matching brand
- **Tie-Breaker Alert**: Orange badge with AlertCircle icon
- **Results Display**: 
  - Dynamic dosha icon (Wind/Flame/Droplets)
  - Color-coded progress bars
  - Dosha info card with elements & qualities

### Color Scheme
- Background: `#FFFBF2` (cream)
- Primary: `#2F4F2F` (forest green)
- Accent: `#E07A5F` (terracotta/orange)
- Vata: Blue
- Pitta: Orange
- Kapha: Green

---

## 📊 Database Schema

### `profiles` Table (Updated)

| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid | Primary key (Supabase Auth user ID) |
| `location_lat` | decimal | Latitude from geolocation |
| `location_long` | decimal | Longitude from geolocation |
| `last_login_date` | date | Date of last test/login |
| `prakriti_primary` | text | Primary dosha (Vata/Pitta/Kapha) |
| `prakriti_secondary` | text | Secondary dosha |
| `prakriti_scores` | jsonb | `{"v": 40, "p": 35, "k": 25}` |

---

## 🔗 Navigation Flow

```
Landing Page (/)
    ↓
Click "Get Started"
    ↓
[Logged in?]
  ├─ Yes → /prakriti-test
  └─ No → Auth Modal
            ↓
        Sign Up/Login
            ↓
        /prakriti-test
            ↓
        Permission Modal
            ↓
        15 Core Questions
            ↓
        [<15% difference?]
          ├─ Yes → Tie-Breaker (5 questions)
          └─ No → Results Page
                    ↓
                Save to Supabase
                    ↓
            "View Recommendations" (future: redirect to diet page)
```

---

## 🛠️ Next Steps (Future Features)

1. **Diet Recommendations Page** - Display personalized food suggestions based on:
   - Primary/Secondary Prakriti
   - Location (seasonal foods)
   - Current season
   
2. **Retake Test** - Allow users to retake after 6 months

3. **Result Sharing** - Generate shareable prakriti cards

4. **Detailed Dosha Profiles** - Expand dosha info pages

---

## 🐛 Troubleshooting

### Location Permission Denied
- Test proceeds anyway (skip button)
- Seasonal recommendations won't be available
- User can still get prakriti result

### Tie-Breaker Not Triggering
- Check threshold: Top 2 doshas must be <15% apart
- Example: Vata 40%, Pitta 38% → **Triggers** (2% difference)
- Example: Vata 45%, Pitta 30% → **No trigger** (15% difference)

### Supabase Errors
- Verify `.env` has correct credentials
- Check profiles table exists with new columns
- Ensure user is authenticated before saving

---

## 📝 Question Bank Structure

```javascript
coreQuestions = [
  {
    id: 'q1',
    text: "What is your typical body build?",
    options: [
      { text: "Thin, lean, hard to gain weight", value: 0 },  // Vata
      { text: "Medium build, muscular", value: 1 },           // Pitta
      { text: "Large frame, gains weight easily", value: 2 }  // Kapha
    ]
  },
  // ... 14 more
]

tieBreakers = {
  VP: [ /* 5 questions for Vata-Pitta */ ],
  PK: [ /* 5 questions for Pitta-Kapha */ ],
  VK: [ /* 5 questions for Vata-Kapha */ ]
}

doshaInfo = {
  Vata: {
    element: "Air + Ether",
    qualities: "Light, Cold, Dry, Mobile",
    characteristics: "Creative, energetic, quick-thinking..."
  },
  // ... Pitta, Kapha
}
```

---

## 🎉 Feature Complete!

Your Prakriti Test is now fully functional with:

✅ Location permissions  
✅ 15-question core assessment  
✅ Intelligent tie-breaker system  
✅ Beautiful UI matching AyuRithm brand  
✅ Supabase integration for persistence  
✅ React Router navigation  
✅ Auth flow integration  

Run `npm start` and test the full flow! 🚀
