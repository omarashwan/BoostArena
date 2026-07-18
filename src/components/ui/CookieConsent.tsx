import { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';

const STORAGE_KEY = 'boostarena-cookie-consent';

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(STORAGE_KEY);
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, 'accepted');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-4 md:right-auto md:max-w-md z-[80] animate-fade-up">
      <div className="glass p-4 flex items-start gap-3">
        <Cookie className="w-5 h-5 text-neon-amber flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-sm text-slate-300 mb-3">
            We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
          </p>
          <div className="flex gap-2">
            <button onClick={accept} className="btn-primary text-xs px-4 py-2">Accept</button>
            <button onClick={() => setVisible(false)} className="btn-ghost text-xs">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
