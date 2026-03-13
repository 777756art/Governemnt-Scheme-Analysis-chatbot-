import { useState } from 'react';

interface SchemeCardProps {
  scheme: {
    id: string;
    name: string;
    category: string;
    description: string;
    eligibility?: string[];
    benefits?: string[];
    application_process?: string[];
    official_link?: string;
  };
}

export default function SchemeCard({ scheme }: SchemeCardProps) {
  const [expanded, setExpanded] = useState(false);

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      Agriculture: 'bg-green-600 text-green-100',
      Business: 'bg-purple-600 text-purple-100',
      Finance: 'bg-blue-600 text-blue-100',
      Employment: 'bg-orange-600 text-orange-100',
      Healthcare: 'bg-red-600 text-red-100',
      Education: 'bg-indigo-600 text-indigo-100',
    };
    return colors[category] || 'bg-slate-600 text-slate-100';
  };

  return (
    <div className="bg-slate-800 rounded-lg border border-slate-600 hover:border-slate-500 transition-all p-3 mb-3">
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h4 className="font-semibold text-slate-100 text-sm">{scheme.name}</h4>
          <span className={`inline-block text-xs px-2 py-1 rounded mt-1 ${getCategoryColor(scheme.category)}`}>
            {scheme.category}
          </span>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-slate-400 hover:text-slate-200 text-lg ml-2"
        >
          {expanded ? '−' : '+'}
        </button>
      </div>

      <p className="text-xs text-slate-300 mb-2">{scheme.description}</p>

      {expanded && (
        <div className="mt-3 space-y-2 text-xs">
          {scheme.eligibility && (
            <div>
              <p className="font-semibold text-slate-200">Eligibility:</p>
              <ul className="ml-3 text-slate-300 space-y-1">
                {scheme.eligibility.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>
          )}

          {scheme.benefits && (
            <div>
              <p className="font-semibold text-slate-200">Key Benefits:</p>
              <ul className="ml-3 text-slate-300 space-y-1">
                {scheme.benefits.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>
          )}

          {scheme.application_process && (
            <div>
              <p className="font-semibold text-slate-200">Application Process:</p>
              <ol className="ml-3 text-slate-300 space-y-1">
                {scheme.application_process.map((item, idx) => (
                  <li key={idx}>{idx + 1}. {item}</li>
                ))}
              </ol>
            </div>
          )}

          {scheme.official_link && (
            <a
              href={scheme.official_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs transition-colors"
            >
              Visit Official Website →
            </a>
          )}
        </div>
      )}
    </div>
  );
}
