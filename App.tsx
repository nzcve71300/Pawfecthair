import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LandingPage from './pages/LandingPage';
import Checkout from './pages/Checkout';
import Admin from './pages/Admin';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [showToast, setShowToast] = useState(true);

  useEffect(() => {
    // Hide toast after 5 seconds
    const timer = setTimeout(() => {
      setShowToast(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <div className="relative">
        {/* Live Purchase Toast */}
        {showToast && (
          <div className="toast live-notification">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-sm">Someone just purchased!</p>
                <p className="text-xs text-gray-500 mt-1">2x Duo Pack - Cape Town, SA</p>
                <p className="text-xs text-gray-400 mt-0.5">2 minutes ago</p>
              </div>
            </div>
          </div>
        )}

        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;