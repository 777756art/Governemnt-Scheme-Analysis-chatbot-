import SchemeCard from './SchemeCard';

interface ChatMessageProps {
  message: {
    id: string;
    type: 'user' | 'assistant';
    content: string;
  };
  schemes?: any[];
}

export default function ChatMessage({ message, schemes }: ChatMessageProps) {
  const formatContent = (text: string) => {
    return text.split('\n').map((line, index) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return (
          <strong key={index} className="block font-semibold text-slate-100 mb-1">
            {line.replace(/\*\*/g, '')}
          </strong>
        );
      }
      if (line.startsWith('•')) {
        return (
          <li key={index} className="ml-4 text-slate-300">
            {line.substring(1).trim()}
          </li>
        );
      }
      return (
        <p key={index} className="text-slate-300">
          {line || <br />}
        </p>
      );
    });
  };

  return (
    <div className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-2xl ${
          message.type === 'user'
            ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-2xl rounded-tr-sm'
            : 'bg-gradient-to-r from-slate-700 to-slate-600 text-slate-100 rounded-2xl rounded-tl-sm'
        } p-4 shadow-lg`}
      >
        <div className={message.type === 'user' ? '' : 'space-y-1'}>
          {formatContent(message.content)}
        </div>

        {schemes && schemes.length > 0 && (
          <div className="mt-4 space-y-3">
            <div className="border-t border-slate-500 pt-3">
              {schemes.map((scheme) => (
                <SchemeCard key={scheme.id} scheme={scheme} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
