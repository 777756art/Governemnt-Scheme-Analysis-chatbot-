import React, { useState } from 'react';
import { TamilNaduSchemesViewer } from './TamilNaduSchemesViewer';

interface StatesSchemesViewerProps {
  language: 'en' | 'hi' | 'ta';
  onClose: () => void;
}

export const StatesSchemesViewer: React.FC<StatesSchemesViewerProps> = ({ language, onClose }) => {
  const [selectedState, setSelectedState] = useState<string | null>('tamil_nadu');

  const states = [
    { id: 'tamil_nadu', name: 'Tamil Nadu', region: 'South' },
    { id: 'maharashtra', name: 'Maharashtra', region: 'West' },
    { id: 'karnataka', name: 'Karnataka', region: 'South' },
    { id: 'andhra_pradesh', name: 'Andhra Pradesh', region: 'South' },
    { id: 'telangana', name: 'Telangana', region: 'South' },
    { id: 'kerala', name: 'Kerala', region: 'South' },
    { id: 'uttar_pradesh', name: 'Uttar Pradesh', region: 'North' },
    { id: 'delhi', name: 'Delhi', region: 'North' },
    { id: 'punjab', name: 'Punjab', region: 'North' },
    { id: 'haryana', name: 'Haryana', region: 'North' },
    { id: 'bihar', name: 'Bihar', region: 'East' },
    { id: 'west_bengal', name: 'West Bengal', region: 'East' },
    { id: 'odisha', name: 'Odisha', region: 'East' },
    { id: 'gujarat', name: 'Gujarat', region: 'West' },
    { id: 'rajasthan', name: 'Rajasthan', region: 'North' },
  ];

  if (selectedState === 'tamil_nadu') {
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-end">
        <div className="w-full h-screen overflow-y-auto">
          <div className="sticky top-0 bg-slate-900 border-b border-slate-700 p-4 flex justify-between items-center z-10">
            <h2 className="text-white font-bold text-lg">Tamil Nadu Schemes</h2>
            <button
              onClick={() => setSelectedState(null)}
              className="text-gray-400 hover:text-white text-2xl"
            >
              ✕
            </button>
          </div>
          <TamilNaduSchemesViewer language={language} />
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="border-b border-slate-700 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white">
            {language === 'en' && 'All State Government Schemes'}
            {language === 'hi' && 'सभी राज्य सरकारी योजनाएँ'}
            {language === 'ta' && 'அனைத்து மாநில அரசு திட்டங்கள்'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-3xl leading-none"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6">
            <p className="text-gray-300 mb-6">
              {language === 'en' && 'Select a state to view all government schemes available in that state.'}
              {language === 'hi' && 'उस राज्य में उपलब्ध सभी सरकारी योजनाओं को देखने के लिए कोई राज्य चुनें।'}
              {language === 'ta' && 'அந்த மாநிலத்தில் கிடைக்கும் அனைத்து அரசு திட்டங்களைப் பார்க்க ஒரு மாநிலத்தைத் தேர்ந்தெடுக்கவும்.'}
            </p>

            {/* Regions */}
            {['South', 'North', 'East', 'West'].map(region => (
              <div key={region} className="mb-8">
                <h3 className="text-lg font-bold text-orange-400 mb-4">
                  {region === 'South' && '🏔️ South India'}
                  {region === 'North' && '❄️ North India'}
                  {region === 'East' && '🌾 East India'}
                  {region === 'West' && '🏙️ West India'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {states
                    .filter(s => s.region === region)
                    .map(state => (
                      <button
                        key={state.id}
                        onClick={() => setSelectedState(state.id)}
                        className="p-4 bg-slate-800 border border-slate-700 rounded-lg hover:border-orange-500 hover:bg-slate-700 transition-all text-left group"
                      >
                        <p className="text-white font-semibold group-hover:text-orange-400">{state.name}</p>
                        <p className="text-gray-400 text-sm">
                          {state.id === 'tamil_nadu' && '8+ schemes available'}
                          {state.id !== 'tamil_nadu' && 'Coming soon'}
                        </p>
                      </button>
                    ))}
                </div>
              </div>
            ))}

            {/* Info Box */}
            <div className="mt-8 bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
              <p className="text-blue-300 text-sm">
                {language === 'en' && '💡 Currently, Tamil Nadu schemes are fully available. Other state schemes will be added soon. Stay tuned!'}
                {language === 'hi' && '💡 वर्तमान में, तमिलनाडु योजनाएँ पूरी तरह उपलब्ध हैं। अन्य राज्य की योजनाएँ जल्द ही जोड़ी जाएंगी।'}
                {language === 'ta' && '💡 தற்போது, தமிழ்நாடு திட்டங்கள் முழுமையாக கிடைக்கின்றன. பிற மாநில திட்டங்கள் விரைவில் சேர்க்கப்படும்.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
