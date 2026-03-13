import React, { useState } from 'react';
import { tamilNaduSchemesDatabase } from '../data/tamilnadu-schemes';

interface TamilNaduSchemesViewerProps {
  language: 'en' | 'hi' | 'ta';
}

export const TamilNaduSchemesViewer: React.FC<TamilNaduSchemesViewerProps> = ({ language }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...new Set(tamilNaduSchemesDatabase.map(s => s.category))];
  const filteredSchemes = selectedCategory === 'All' 
    ? tamilNaduSchemesDatabase 
    : tamilNaduSchemesDatabase.filter(s => s.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-4xl">📍</span>
          <h1 className="text-4xl font-bold text-white">
            {language === 'en' && 'Tamil Nadu Government Schemes'}
            {language === 'hi' && 'तमिलनाडु सरकारी योजनाएँ'}
            {language === 'ta' && 'தமிழ்நாடு அரசு திட்டங்கள்'}
          </h1>
        </div>
        <p className="text-gray-300 text-lg mb-2">
          {language === 'en' && 'Comprehensive guide to all major Tamil Nadu government schemes'}
          {language === 'hi' && 'तमिलनाडु की सभी प्रमुख सरकारी योजनाओं के लिए व्यापक गाइड'}
          {language === 'ta' && 'தமிழ்நாடு அரசின் அனைத்து முக்கிய திட்டங்களுக்கான விரிவான வழிகாட்டி'}
        </p>
      </div>

      {/* Category Filter */}
      <div className="max-w-6xl mx-auto mb-6">
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full transition-all ${
                selectedCategory === category
                  ? 'bg-orange-500 text-white'
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <p className="text-gray-400 text-sm mt-4">
          {language === 'en' && `Showing ${filteredSchemes.length} schemes`}
          {language === 'hi' && `${filteredSchemes.length} योजनाएँ दिखा रहे हैं`}
          {language === 'ta' && `${filteredSchemes.length} திட்டங்கள் காட்டப்படுகிறது`}
        </p>
      </div>

      {/* Schemes Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 gap-4 md:gap-6">
        {filteredSchemes.map(scheme => (
          <div
            key={scheme.id}
            className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden hover:border-orange-500 transition-all"
          >
            {/* Scheme Header */}
            <button
              onClick={() => setExpandedId(expandedId === scheme.id ? null : scheme.id)}
              className="w-full p-4 md:p-6 flex items-start justify-between hover:bg-slate-700/50 transition-colors text-left"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-xs font-semibold">
                    {scheme.category}
                  </span>
                  {scheme.state && (
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-semibold">
                      {scheme.state}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{scheme.name}</h3>
                <p className="text-gray-400 text-sm">{scheme.description}</p>
              </div>
              <div className="ml-4 text-2xl">
                {expandedId === scheme.id ? '▼' : '▶'}
              </div>
            </button>

            {/* Expanded Content */}
            {expandedId === scheme.id && (
              <div className="border-t border-slate-700 p-4 md:p-6 bg-slate-700/30 space-y-6">
                {/* Eligibility */}
                <div>
                  <h4 className="text-lg font-bold text-orange-400 mb-3">
                    {language === 'en' && '✓ Eligibility Criteria'}
                    {language === 'hi' && '✓ पात्रता मानदंड'}
                    {language === 'ta' && '✓ தகுதி அளவுகோள்'}
                  </h4>
                  <ul className="space-y-2">
                    {scheme.eligibility.map((item, idx) => (
                      <li key={idx} className="text-gray-300 flex items-start gap-2">
                        <span className="text-green-400 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Benefits */}
                <div>
                  <h4 className="text-lg font-bold text-orange-400 mb-3">
                    {language === 'en' && '💰 Benefits'}
                    {language === 'hi' && '💰 लाभ'}
                    {language === 'ta' && '💰 நன்மைகள்'}
                  </h4>
                  <ul className="space-y-2">
                    {scheme.benefits.map((benefit, idx) => (
                      <li key={idx} className="text-gray-300 flex items-start gap-2">
                        <span className="text-yellow-400 mt-1">✓</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Application Process */}
                <div>
                  <h4 className="text-lg font-bold text-orange-400 mb-3">
                    {language === 'en' && '📋 How to Apply'}
                    {language === 'hi' && '📋 कैसे आवेदन करें'}
                    {language === 'ta' && '📋 விண்ணப்பம் செய்வது எப்படி'}
                  </h4>
                  <ol className="space-y-2">
                    {scheme.application_process.map((step, idx) => (
                      <li key={idx} className="text-gray-300 flex gap-3">
                        <span className="text-blue-400 font-bold min-w-6">{idx + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Documents Required */}
                {scheme.documents_required && (
                  <div>
                    <h4 className="text-lg font-bold text-orange-400 mb-3">
                      {language === 'en' && '📄 Required Documents'}
                      {language === 'hi' && '📄 आवश्यक दस्तावेज़'}
                      {language === 'ta' && '📄 தேவையான ஆவணங்கள்'}
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {scheme.documents_required.map((doc, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-gray-300">
                          <span className="text-red-400">📎</span>
                          <span>{doc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Additional Info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-800 p-4 rounded-lg">
                  {scheme.total_amount && (
                    <div>
                      <p className="text-gray-400 text-sm">
                        {language === 'en' && 'Total Amount'}
                        {language === 'hi' && 'कुल राशि'}
                        {language === 'ta' && 'மொத்த தொகை'}
                      </p>
                      <p className="text-orange-400 font-bold text-lg">{scheme.total_amount}</p>
                    </div>
                  )}
                  {scheme.total_annual_scholarship && (
                    <div>
                      <p className="text-gray-400 text-sm">
                        {language === 'en' && 'Annual Benefit'}
                        {language === 'hi' && 'वार्षिक लाभ'}
                        {language === 'ta' && 'வার்ષिक நன்மை'}
                      </p>
                      <p className="text-orange-400 font-bold text-lg">{scheme.total_annual_scholarship}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-gray-400 text-sm">
                      {language === 'en' && 'Application Deadline'}
                      {language === 'hi' && 'आवेदन की समय सीमा'}
                      {language === 'ta' && 'விண்ணப்பத்தின் கடைசி தேதி'}
                    </p>
                    <p className="text-blue-400 font-bold text-sm">{scheme.application_deadline}</p>
                  </div>
                </div>

                {/* Official Link */}
                <div className="flex items-center gap-2 pt-4 border-t border-slate-700">
                  <a
                    href={scheme.official_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-orange-400 hover:text-orange-300 font-semibold"
                  >
                    <span>🔗</span>
                    {language === 'en' && 'Visit Official Website'}
                    {language === 'hi' && 'आधिकारिक वेबसाइट पर जाएँ'}
                    {language === 'ta' && 'அधिகாரப்பூর்வ வலைத்தளத்திற்குச் செல்லவும்'}
                  </a>
                </div>

                {/* Contact Info */}
                {scheme.contact && (
                  <div className="pt-2 border-t border-slate-700">
                    <p className="text-gray-400 text-sm">
                      <span className="font-semibold">
                        {language === 'en' && 'Contact: '}
                        {language === 'hi' && 'संपर्क: '}
                        {language === 'ta' && 'தொடர்பு: '}
                      </span>
                      {scheme.contact}
                    </p>
                  </div>
                )}

                {/* Notes */}
                {scheme.notes && (
                  <div className="bg-blue-500/10 border border-blue-500/30 p-4 rounded-lg">
                    <p className="text-blue-300 text-sm italic">
                      <span className="font-semibold">
                        {language === 'en' && 'Note: '}
                        {language === 'hi' && 'नोट: '}
                        {language === 'ta' && 'குறிப்பு: '}
                      </span>
                      {scheme.notes}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Summary Statistics */}
      <div className="max-w-6xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-lg text-white">
          <p className="text-sm opacity-90 mb-1">
            {language === 'en' && 'Total Schemes'}
            {language === 'hi' && 'कुल योजनाएँ'}
            {language === 'ta' && 'மொத்த திட்டங்கள்'}
          </p>
          <p className="text-3xl font-bold">{tamilNaduSchemesDatabase.length}</p>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-lg text-white">
          <p className="text-sm opacity-90 mb-1">
            {language === 'en' && 'Categories'}
            {language === 'hi' && 'श्रेणियाँ'}
            {language === 'ta' && 'வகைகள்'}
          </p>
          <p className="text-3xl font-bold">{categories.length - 1}</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-lg text-white">
          <p className="text-sm opacity-90 mb-1">
            {language === 'en' && 'Women-Focused'}
            {language === 'hi' && 'महिला-केंद्रित'}
            {language === 'ta' && 'பெண்கள்-கவனம்'}
          </p>
          <p className="text-3xl font-bold">5</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-lg text-white">
          <p className="text-sm opacity-90 mb-1">
            {language === 'en' && 'Education & Agriculture'}
            {language === 'hi' && 'शिक्षा & कृषि'}
            {language === 'ta' && 'கல்வி & விவசாயம்'}
          </p>
          <p className="text-3xl font-bold">4</p>
        </div>
      </div>
    </div>
  );
};
