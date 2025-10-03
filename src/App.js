import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import OurStory from './components/OurStory';
import LoveLetter from './components/LoveLetter';
import FutureDreams from './components/FutureDreams';
import Birthday from './components/Birthday';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/story" element={<OurStory />} />
        <Route path="/love-letter" element={<LoveLetter />} />
        <Route path="/future" element={<FutureDreams />} />
        <Route path="/birthday" element={<Birthday />} />
      </Routes>
    </Router>
  );
}

export default App;
