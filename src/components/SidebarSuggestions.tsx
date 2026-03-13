interface SidebarSuggestionsProps {
  onSuggestionClick: (suggestion: string) => void;
}

const suggestions = [
  'Tell me about PM-KISAN scheme',
  'Startup schemes in India',
  'Schemes for farmers',
  'Women entrepreneurship schemes',
  'Youth employment programs',
  'Financial schemes for small business',
  'Agricultural insurance schemes',
  'Government healthcare schemes',
];

export default function SidebarSuggestions({ onSuggestionClick }: SidebarSuggestionsProps) {
  return (
    <div className="space-y-2">
      {suggestions.map((suggestion, index) => (
        <button
          key={index}
          onClick={() => onSuggestionClick(suggestion)}
          className="w-full text-left text-xs px-3 py-2 rounded bg-slate-700 hover:bg-slate-600 text-slate-200 hover:text-slate-100 transition-colors border border-slate-600 hover:border-slate-500"
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
}
