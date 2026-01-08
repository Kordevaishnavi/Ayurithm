# 🎯 Final Setup Checklist

## ⚡ Quick Start (5 minutes)

### Step 1: Update Supabase Database
1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project (qjicvqgueekdlqdvnaxo)
3. Click **SQL Editor** in sidebar
4. Create a new query
5. Copy and paste this:

```sql
ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS location_lat DECIMAL(10, 8),
ADD COLUMN IF NOT EXISTS location_long DECIMAL(11, 8),
ADD COLUMN IF NOT EXISTS last_login_date DATE,
ADD COLUMN IF NOT EXISTS prakriti_primary TEXT,
ADD COLUMN IF NOT EXISTS prakriti_secondary TEXT,
ADD COLUMN IF NOT EXISTS prakriti_scores JSONB;
```

6. Click **Run** ▶️
7. Verify: Go to **Table Editor** → `profiles` → Should see 6 new columns

---

### Step 2: Verify Files Exist
All files should already be created. Just verify:

```
✅ src/data/questions.js
✅ src/pages/PrakritiTest.jsx  
✅ src/App.js (updated with Router)
✅ src/components/LandingPage.jsx (updated with navigation)
✅ src/components/AuthModal.jsx (updated with redirect)
```

---

### Step 3: Test Locally
1. Make sure dev server is running: `npm start`
2. Open http://localhost:3000
3. Click **"Get Started"**
4. Sign up with test account
5. Allow location permission
6. Answer all 15 questions
7. View results

---

## 📋 Testing Checklist

### Authentication Flow
- [ ] "Get Started" button opens auth modal
- [ ] Can toggle between Sign Up / Sign In
- [ ] Sign up creates account and redirects to test
- [ ] Sign in redirects to test
- [ ] Modal closes after successful auth

### Permission Modal
- [ ] Modal appears after auth
- [ ] "Allow Access" requests browser location
- [ ] Location saves to Supabase (check profiles table)
- [ ] "Skip" button works
- [ ] Can proceed to quiz either way

### Core Quiz (15 Questions)
- [ ] Progress bar updates (0% → 100%)
- [ ] Question counter shows (1 of 15, 2 of 15, etc.)
- [ ] All 15 questions display
- [ ] Can click any option to advance
- [ ] "Go Back" button works
- [ ] Auto-advances to next question after selection

### Tie-Breaker (Conditional)
- [ ] Orange alert badge appears if triggered
- [ ] Shows correct scenario (VP, PK, or VK)
- [ ] 5 additional questions display
- [ ] Progress resets to 1-5
- [ ] Can complete tie-breaker

### Results Page
- [ ] Correct dosha icon shows (Wind/Flame/Droplets)
- [ ] Primary dosha name displays
- [ ] Secondary dosha shows
- [ ] 3 progress bars show percentages
- [ ] Percentages add up to ~100%
- [ ] Dosha info card displays
- [ ] "View Recommendations" button exists

### Database Persistence
- [ ] Open Supabase → Table Editor → profiles
- [ ] Find your test account row
- [ ] Verify `location_lat` has value (if allowed)
- [ ] Verify `location_long` has value (if allowed)
- [ ] Verify `last_login_date` = today
- [ ] Verify `prakriti_primary` = your result
- [ ] Verify `prakriti_secondary` = your second dosha
- [ ] Verify `prakriti_scores` = JSON like `{"v":42,"p":35,"k":23}`

### Navigation
- [ ] Landing page (/) loads all sections
- [ ] Click "Get Started" → auth modal appears
- [ ] After auth → /prakriti-test loads
- [ ] After results → can navigate back to /
- [ ] Re-clicking "Get Started" when logged in → goes to test

---

## 🎨 Visual Verification

### Colors Match
- [ ] Background: Cream `#FFFBF2`
- [ ] Buttons: Forest green `#2F4F2F`
- [ ] Progress bar: Terracotta `#E07A5F`
- [ ] Vata bars: Blue
- [ ] Pitta bars: Orange
- [ ] Kapha bars: Green

### Fonts
- [ ] Headings use Playfair Display (serif)
- [ ] Body text uses default sans-serif

### Responsiveness
- [ ] Test on mobile (DevTools → iPhone)
- [ ] Modal centers properly
- [ ] Question cards stack vertically
- [ ] Progress bar doesn't overflow
- [ ] Results page readable on small screen

---

## 🔍 Debug Checklist (If Issues)

### Issue: Questions not appearing
**Check:**
- [ ] Browser console for errors
- [ ] questions.js exists in src/data/
- [ ] Import statement in PrakritiTest.jsx

### Issue: Navigation not working
**Check:**
- [ ] react-router-dom installed (`npm list react-router-dom`)
- [ ] App.js has `<Router>` wrapper
- [ ] Routes properly defined

### Issue: Auth redirect not working
**Check:**
- [ ] useNavigate imported in AuthModal.jsx
- [ ] navigate('/prakriti-test') called after auth success
- [ ] No errors in browser console

### Issue: Location not saving
**Check:**
- [ ] Browser allowed location permission
- [ ] Supabase columns exist (run SQL again)
- [ ] User is authenticated (check session)
- [ ] No Supabase errors in console

### Issue: Results not saving
**Check:**
- [ ] All 6 columns added to profiles table
- [ ] User ID matches auth user
- [ ] JSONB format is correct
- [ ] Supabase API key valid

---

## 🚀 Deploy to Production

### Option 1: Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables:
   - `REACT_APP_SUPABASE_URL`
   - `REACT_APP_SUPABASE_ANON_KEY`
4. Deploy

### Option 2: Netlify
1. Push code to GitHub
2. Import project in Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`
5. Add environment variables
6. Deploy

### Post-Deploy
- [ ] Update Supabase → Authentication → URL Configuration
- [ ] Add production URL to allowed URLs
- [ ] Test full flow on production site
- [ ] Verify database writes work

---

## 📈 Analytics Setup (Optional)

### Track User Journey
1. Install analytics library (`npm install @vercel/analytics` or similar)
2. Add events:
   - "prakriti_test_started"
   - "prakriti_test_completed"
   - "tiebreaker_triggered"
   - "results_viewed"

### Monitor Errors
1. Install Sentry: `npm install @sentry/react`
2. Initialize in index.js
3. Capture errors in try/catch blocks

---

## ✅ Final Checklist Before Review

- [ ] SQL schema updated in Supabase
- [ ] All tests passing locally
- [ ] No console errors
- [ ] Database persistence verified
- [ ] Mobile responsive
- [ ] Auth flow works
- [ ] Tie-breaker logic tested
- [ ] Results accurate
- [ ] Navigation smooth
- [ ] Code committed to Git
- [ ] Documentation reviewed

---

## 🎉 You're Done!

Once all checkboxes are complete, your Prakriti Test is:
- ✅ Fully functional
- ✅ Production-ready
- ✅ Well-documented
- ✅ Easy to maintain

**Ready for Review 1! 🚀**

---

## 📞 Need Help?

If you encounter issues:
1. Check browser console for errors
2. Review [TESTING_GUIDE.md](TESTING_GUIDE.md)
3. Check [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)
4. Verify all steps in this checklist

**Common Commands:**
```bash
# Start dev server
npm start

# Check for errors
npm run build

# View files
ls src/data/
ls src/pages/

# Verify dependencies
npm list react-router-dom
```

**Supabase Queries:**
```sql
-- View profiles with prakriti data
SELECT id, prakriti_primary, prakriti_secondary, prakriti_scores 
FROM profiles 
WHERE prakriti_primary IS NOT NULL;

-- Check location data
SELECT id, location_lat, location_long, last_login_date
FROM profiles
WHERE location_lat IS NOT NULL;
```

---

**Built with ❤️ for AyuRithm Review 1**
