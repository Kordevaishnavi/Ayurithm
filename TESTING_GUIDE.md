# 🧪 Testing the Prakriti Feature

## Quick Test Steps

### 1. **Start the App**
```bash
cd c:\Users\HP\Documents\BE_Project\review_1
npm start
```

The app should open at `http://localhost:3000`

---

### 2. **Landing Page**
- You should see the AyuRithm landing page
- Click the **"Get Started"** button in the navbar

---

### 3. **Authentication Modal** (If Not Logged In)
The glassmorphic modal will appear with:
- Toggle between "Sign Up" and "Sign In"
- For **Sign Up**, fill in:
  - First Name
  - Last Name
  - Email
  - Password
  - Age
  - Gender (Female/Male/Other)
- Click **"Create Account"**
- After successful signup, you'll be redirected to `/prakriti-test`

---

### 4. **Permission Modal**
You'll see a white rounded card with:
- MapPin icon in green circle
- "Sync with Nature" heading
- Explanation about location for seasonal recommendations
- **"Allow Access & Start Test"** button

**Actions:**
- Click **"Allow Access"** → Browser will ask for location permission
- OR Click **"Skip"** → Proceeds without location

---

### 5. **Core Quiz (15 Questions)**
You'll see:
- **Progress bar** at top (orange/terracotta color)
- Shows "Question X of 15"
- Large question text
- 3 answer options as cards
- Each option has a radio-style indicator
- Click any option to auto-advance

**Sample Questions:**
1. What is your typical body build?
2. What does your skin appearance typically look like?
3. Describe your eyes
4. How is your hair?
5. How are your nails?
... (and 10 more)

---

### 6. **Tie-Breaker (If Needed)**
If your top 2 doshas are within 15% of each other:
- Orange alert badge appears: "Refining Result: VP Analysis"
- 5 additional questions appear
- Same UI as core quiz
- Progress resets to 1-5

**Example Trigger:**
- Core results: Vata 42%, Pitta 40%, Kapha 18%
- Difference = 2% < 15%
- **Tie-breaker VP (Vata-Pitta) activates**

---

### 7. **Results Page**
Beautiful results card showing:
- Dosha icon (Wind/Flame/Droplets)
- "Your Prakriti" heading
- Primary dosha name (e.g., "VATA")
- "with Pitta influence" subtitle
- **Dosha Distribution** section with:
  - 3 progress bars (Vata, Pitta, Kapha)
  - Percentage for each
- **About [Your Dosha]** info box:
  - Element
  - Qualities
  - Traits/Characteristics
- **"View Personalized Recommendations"** button

---

## 🔍 Behind the Scenes

### Database Updates (Check Supabase)

After completing the test, check your Supabase Dashboard → Table Editor → `profiles`:

| Column | Example Value |
|--------|---------------|
| `location_lat` | 37.7749 |
| `location_long` | -122.4194 |
| `last_login_date` | 2024-01-15 |
| `prakriti_primary` | "Vata" |
| `prakriti_secondary` | "Pitta" |
| `prakriti_scores` | `{"v": 42, "p": 38, "k": 20}` |

---

## ✅ Feature Checklist

Test each of these:

- [ ] Click "Get Started" → Opens auth modal
- [ ] Sign up with new account → Redirects to test
- [ ] Location permission request appears
- [ ] Skip location → Test continues
- [ ] Progress bar animates smoothly
- [ ] All 15 questions display correctly
- [ ] Can go back to previous questions
- [ ] Tie-breaker triggers when results are close
- [ ] Results page displays primary/secondary dosha
- [ ] Percentage bars show correct values
- [ ] Data saves to Supabase profiles table
- [ ] Logout and login again → Button says "Get Started" and navigates to test

---

## 🎨 Visual Elements to Verify

### Colors
- ✅ Background: Cream (`#FFFBF2`)
- ✅ Primary buttons: Forest green (`#2F4F2F`)
- ✅ Progress bar: Terracotta (`#E07A5F`)
- ✅ Dosha bars: Blue (Vata), Orange (Pitta), Green (Kapha)

### Animations
- ✅ Progress bar smooth transition
- ✅ Question cards hover effect (border changes to green)
- ✅ Radio button fills on hover
- ✅ Tie-breaker badge pulse animation

### Responsive Design
- ✅ Works on mobile (test with browser DevTools)
- ✅ Modal centers properly
- ✅ Cards stack nicely on small screens

---

## 🐛 Common Issues & Fixes

### Issue: "Cannot read property 'id' of undefined"
**Cause:** Questions file not imported  
**Fix:** Check [questions.js](src/data/questions.js) exists

### Issue: Location permission not working
**Cause:** HTTPS required for geolocation  
**Fix:** Use `localhost` (it's allowed) or deploy to HTTPS host

### Issue: Tie-breaker not triggering
**Cause:** Scores too far apart  
**Fix:** Answer questions to create closer results (manually test)

### Issue: Results not saving to Supabase
**Cause:** Missing table columns  
**Fix:** Run the SQL in [supabase-schema-update.sql](supabase-schema-update.sql)

---

## 📸 Expected Screenshots

### 1. Permission Modal
```
┌─────────────────────────────────────┐
│         🗺️ (MapPin Icon)           │
│                                     │
│       Sync with Nature              │
│                                     │
│  Ayurveda changes with seasons...   │
│                                     │
│  ┌──────────────────────────────┐  │
│  │ 📅 Why we need this:         │  │
│  │ Your ideal diet changes...   │  │
│  └──────────────────────────────┘  │
│                                     │
│  ┌──────────────────────────────┐  │
│  │ Allow Access & Start Test ▶  │  │
│  └──────────────────────────────┘  │
│                                     │
│      Skip (Not Recommended)         │
└─────────────────────────────────────┘
```

### 2. Quiz Question
```
Progress: ████████░░░░░░░░ 8 of 15

Question 8
───────────────────────────────────────

What are your bowel movements like?

┌───────────────────────────────────┐
│ Irregular, prone to constipation ○│
└───────────────────────────────────┘

┌───────────────────────────────────┐
│ Regular, 1-2 times per day       ○│
└───────────────────────────────────┘

┌───────────────────────────────────┐
│ Heavy, sluggish, once per day    ○│
└───────────────────────────────────┘

          ← Go Back
```

### 3. Results
```
┌─────────────────────────────────────┐
│           🌪️ (Wind Icon)           │
│                                     │
│         YOUR PRAKRITI               │
│            VATA                     │
│       with Pitta influence          │
│                                     │
│     Dosha Distribution              │
│  ──────────────────────────────     │
│  Vata   ████████████░░░ 42%        │
│  Pitta  ██████████░░░░ 35%         │
│  Kapha  ██████░░░░░░░░ 23%         │
│                                     │
│  ┌──────────────────────────────┐  │
│  │ About Vata                   │  │
│  │ Element: Air + Ether         │  │
│  │ Qualities: Light, Cold...    │  │
│  └──────────────────────────────┘  │
│                                     │
│  ┌──────────────────────────────┐  │
│  │View Recommendations ✨       │  │
│  └──────────────────────────────┘  │
└─────────────────────────────────────┘
```

---

## 🎯 Success Criteria

You've successfully implemented the feature when:

1. ✅ Users can complete the entire flow without errors
2. ✅ Results appear with correct calculations
3. ✅ Data persists in Supabase
4. ✅ UI matches the AyuRithm design aesthetic
5. ✅ Tie-breaker logic works for close results
6. ✅ Location permission enhances the experience
7. ✅ Navigation flows smoothly (landing → auth → test → results)

---

## 🚀 Next: Deploy & Share!

Once everything works locally:
1. Push to GitHub
2. Deploy to Vercel/Netlify
3. Update Supabase auth settings with production URL
4. Test in production
5. Share with users!

**Your Prakriti Test is ready for Review 1! 🎉**
