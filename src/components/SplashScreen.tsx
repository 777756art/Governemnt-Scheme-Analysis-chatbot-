import { useState } from 'react';
import type { Language } from '../data/translations';
import { translate } from '../data/translations';

interface SplashScreenProps {
  onLanguageSelect: (language: Language) => void;
}

export default function SplashScreen({ onLanguageSelect }: SplashScreenProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);

  const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'en', name: 'English', flag: '🇮🇳' },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
    { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  ];

  const handleContinue = () => {
    if (selectedLanguage) {
      onLanguageSelect(selectedLanguage);
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-50 flex items-center justify-center z-50">
      {/* Background Animation */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6">
        {/* Logo & Title */}
        <div className="text-center mb-12 animate-fadeIn">
          <div className="inline-block mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-4xl">🏛️</span>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent">
              {translate('splash.welcome', 'en')}
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
            {translate('splash.title', 'en')}
          </h2>

          <p className="text-slate-600 text-lg">
            {translate('splash.subtitle', 'en')}
          </p>

          <p className="text-slate-500 text-sm mt-2">
            {translate('splash.secure', 'en')}
          </p>
        </div>

        {/* Language Selection */}
        <div className="w-full max-w-2xl animate-fadeIn delay-200">
          <h3 className="text-center text-xl font-semibold text-slate-700 mb-6">
            {selectedLanguage
              ? 'Select an option to continue'
              : translate('splash.select_language', 'en')
            }
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setSelectedLanguage(lang.code)}
                className={`p-6 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${selectedLanguage === lang.code
                    ? 'border-blue-500 bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/50'
                    : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700 shadow-sm'
                  }`}
              >
                <div className="text-4xl mb-2">{lang.flag}</div>
                <div className="font-semibold text-lg">{lang.name}</div>
              </button>
            ))}
          </div>

          {/* Continue Button */}
          <button
            onClick={handleContinue}
            disabled={!selectedLanguage}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 transform ${selectedLanguage
                ? 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white shadow-lg shadow-blue-500/50 hover:scale-105'
                : 'bg-slate-700 text-slate-400 cursor-not-allowed'
              }`}
          >
            {translate('splash.continue', 'en')} →
          </button>
        </div>

        {/* Features Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl w-full">
          <div className="text-center">
            <div className="text-3xl mb-2">🔍</div>
            <p className="text-slate-600 text-sm">Smart Search</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🌐</div>
            <p className="text-slate-600 text-sm">Multi-Language</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🔒</div>
            <p className="text-slate-600 text-sm">Secure & Safe</p>
          </div>
        </div>
      </div>
    </div>
  );
}
