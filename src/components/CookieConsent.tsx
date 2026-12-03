import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { IconGovernanceShield } from '@/components/icons/JulishaIcons';

const CONSENT_KEY = 'julisha_consent_acknowledged';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasConsented = localStorage.getItem(CONSENT_KEY);
    if (!hasConsented) {
      // Small delay to prevent flash on page load
      const timer = setTimeout(() => setIsVisible(true), 500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcknowledge = () => {
    localStorage.setItem(CONSENT_KEY, 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie and Analytics Notice"
      className="fixed bottom-4 left-4 right-20 md:right-auto md:max-w-lg z-[60] rounded-xl bg-black/95 border border-[#FFD700]/40 shadow-2xl backdrop-blur-sm"
    >
      <div className="px-4 py-3.5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 flex-1">
            <IconGovernanceShield className="w-4 h-4 text-[#FFD700] flex-shrink-0 mt-0.5" />
            <p className="text-xs text-gray-200 leading-relaxed">
              This platform uses analytics to optimize your executive experience. Continued use signifies acceptance of our{' '}
              <Link to="/terms" className="text-[#FFD700] hover:text-[#FFE44D] underline">
                Terms
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="text-[#FFD700] hover:text-[#FFE44D] underline">
                Privacy Policy
              </Link>.
            </p>
          </div>
          <Button
            onClick={handleAcknowledge}
            size="sm"
            className="bg-[#FFD700] hover:bg-[#FFE44D] text-black font-semibold whitespace-nowrap min-h-[40px] px-4 self-end sm:self-center"
          >
            Acknowledge
          </Button>
        </div>
      </div>
    </div>
  );
}
