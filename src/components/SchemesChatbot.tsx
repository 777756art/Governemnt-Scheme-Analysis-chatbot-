import { useState, useRef, useEffect } from 'react';
import type { Language } from '../data/translations';
import { schemesDatabase } from '../data/schemes';
import { retrieveRelevantSchemes } from '../utils/rag';
import ChatMessage from './ChatMessage';
import InputArea from './InputArea';
import SidebarSuggestions from './SidebarSuggestions';
import Header from './Header';
import { StatesSchemesViewer } from './StatesSchemesViewer';
import RAGConceptExplainer from './RAGConceptExplainer';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  schemes?: any[];
}

interface User {
  name: string;
  email: string;
}

interface SchemesChatbotProps {
  language: Language;
  user: User;
  onLogout: () => void;
}

export default function SchemesChatbot({ language }: SchemesChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: language === 'ta'
        ? 'வணக்கம்! 🙏 நான் உங்கள் அரசு திட்ட உதவியாளர் ஆவேன். PMJDY, MUDRA, PM-KISAN, மற்றும் பல திட்டங்களைப் பற்றி உங்களுக்கு உதவ முடியும். என்னை ஏதேனும் திட்டம் பற்றி கேளுங்கள்!'
        : language === 'hi'
          ? 'नमस्ते! 🙏 मैं आपका भारतीय सरकारी योजना सहायक हूँ। मैं आपको PMJDY, MUDRA, PM-KISAN और कई अन्य योजनाओं को समझने में मदद कर सकता हूँ। मुझसे किसी भी योजना के बारे में पूछें!'
          : 'Namaste! 🙏 I am your Indian Government Scheme Assistant. I can help you find and understand various government schemes like PMJDY, MUDRA, PM-Kisan, and many more. Ask me about any scheme or your needs!',
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showStateSchemes, setShowStateSchemes] = useState(false);
  const [showRAGExplainer, setShowRAGExplainer] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (userMessage: string) => {
    if (!userMessage.trim()) return;

    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: userMessage,
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    // Simulate processing delay
    setTimeout(() => {
      // Use RAG to retrieve relevant schemes
      const relevantSchemes = retrieveRelevantSchemes(userMessage, schemesDatabase);

      // Generate assistant response
      let assistantContent = '';

      if (relevantSchemes.length === 0) {
        assistantContent =
          "I couldn't find a specific scheme matching your query. Could you provide more details? You can ask about:\n• Agriculture schemes (PM-Kisan, Fasal Bima)\n• Startup schemes (MUDRA, Startup India)\n• Financial inclusion (PMJDY, PMJJBY)\n• Employment (PMEGP, NRLM)\n• Or any specific scheme name";
      } else {
        assistantContent = `I found ${relevantSchemes.length} relevant scheme(s) for you:\n\n`;
        relevantSchemes.forEach((scheme: any, index: number) => {
          assistantContent += `${index + 1}. **${scheme.name}** (${scheme.category})\n   ${scheme.description}\n\n`;
        });
        assistantContent += 'Would you like detailed information about any of these schemes?';
      }

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: assistantContent,
        schemes: relevantSchemes,
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setLoading(false);
    }, 800);
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden text-slate-900">
      {/* Background Animation */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute top-0 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      {/* Sidebar */}
      <div
        className={`${sidebarOpen ? 'w-64' : 'w-0'
          } transition-all duration-300 bg-white border-r border-slate-200 flex flex-col overflow-hidden z-10 shadow-sm`}
      >
        <div className="p-4 border-b border-slate-200">
          <h2 className="text-sm font-semibold text-slate-800 mb-4">Quick Suggestions</h2>
          <SidebarSuggestions onSuggestionClick={handleSuggestionClick} />
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          <div className="text-xs text-slate-600 space-y-3">
            <div>
              <h3 className="font-semibold text-slate-800 mb-2">Featured Schemes</h3>
              <ul className="space-y-1 text-xs">
                <li className="text-slate-600 hover:text-blue-600 cursor-pointer">• PM-KISAN</li>
                <li className="text-slate-600 hover:text-blue-600 cursor-pointer">• MUDRA Yojana</li>
                <li className="text-slate-600 hover:text-blue-600 cursor-pointer">• Fasal Bima</li>
                <li className="text-slate-600 hover:text-blue-600 cursor-pointer">• PMJDY</li>
                <li className="text-slate-600 hover:text-blue-600 cursor-pointer">• PMEGP</li>
              </ul>
            </div>
            <div className="border-t border-slate-200 pt-3">
              <h3 className="font-semibold text-slate-800 mb-2">Categories</h3>
              <ul className="space-y-1 text-xs">
                <li className="text-slate-600 hover:text-blue-600 cursor-pointer">🌾 Agriculture</li>
                <li className="text-slate-600 hover:text-blue-600 cursor-pointer">💼 Business</li>
                <li className="text-slate-600 hover:text-blue-600 cursor-pointer">💰 Finance</li>
                <li className="text-slate-600 hover:text-blue-600 cursor-pointer">👔 Employment</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative z-20">
        {/* Header */}
        <Header
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          onRAGExplainer={() => setShowRAGExplainer(true)}
          onStateSchemes={() => setShowStateSchemes(true)}
        />

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              schemes={message.schemes}
            />
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-200 text-slate-800 shadow-sm rounded-lg p-4 max-w-md">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <InputArea onSendMessage={handleSendMessage} disabled={loading} />
      </div>

      <RAGConceptExplainer
        isOpen={showRAGExplainer}
        onClose={() => setShowRAGExplainer(false)}
      />
    </div>
  );
}
