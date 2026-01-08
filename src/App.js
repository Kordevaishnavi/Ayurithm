import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ContactFooter from './components/ContactFooter';
import PrakritiTest from './pages/PrakritiTest';
import UserProfile from './pages/UserProfile';
import DietAllergyFlow from './components/DietAllergyFlow';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={
            <>
              <LandingPage />
              <AboutSection />
              <ServicesSection />
              <ContactFooter />
            </>
          } />
          <Route path="/prakriti-test" element={<PrakritiTest />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/diet-allergy" element={<DietAllergyFlow />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
