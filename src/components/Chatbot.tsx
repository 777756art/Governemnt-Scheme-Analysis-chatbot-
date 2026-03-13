import { useState, useRef, useEffect } from 'react';
import { Send, MessageCircle, X } from 'lucide-react';

const CHATBOT_RESPONSES: { [key: string]: string } = {
  'credit score': 'A credit score ranges from 300-900. Higher scores improve your loan eligibility. We recommend maintaining a score above 700.',
  'loan eligibility': 'Your eligibility depends on: credit score, age, income, employment, existing debts, and property ownership. Submit an application for AI prediction!',
  'interest rate': 'Interest rates vary based on credit score and risk profile. Generally range from 7-15% annually. Apply to see your personalized rate.',
  'emi': 'EMI (Equated Monthly Installment) is calculated as: EMI = (Loan Amount × Rate × Time) / Total Months. Lower loan terms mean higher monthly payments.',
  'employment': 'Full employment is preferred. Self-employed individuals need 2 years of business history. Freelancers can apply with stable income proof.',
  'dependent': 'Having dependents may affect your debt-to-income ratio. We factor in your income relative to number of dependents.',
  'property': 'Owning property significantly improves loan eligibility as it reduces lender risk. It can provide up to 10 additional points.',
  'age': 'Applicants must be 18-70 years old. Those aged 25-55 receive optimal scoring for age factor.',
  'debt': 'We use debt-to-income ratio (DTI). Keep it below 36% for optimal approval. Below 43% is generally acceptable.',
  'documents': 'Typically needed: ID proof, income proof, employment letter, bank statements, property documents. Upload during formal verification.',
  'rejection': 'If rejected, you can improve your credit score, increase income, reduce existing debts, or reapply after 3-6 months.',
  'approved': 'Great! Next steps: document verification, fund disbursement, loan agreement signing. You\'ll be contacted by our team.',
  'help': 'I can help with: credit score, eligibility, EMI, interest rates, documents, employment, dependents, property, debt ratio, and more!',
  'default': 'That\'s a great question! I\'m here to help with loan-related queries. Ask me about eligibility, EMI, credit score, employment, or apply for a loan!',
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(true);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'bot'; content: string }>>([
    { role: 'bot', content: 'Hi! I\'m LoanBot AI. I can help you understand your loan eligibility, answer questions about EMI, credit scores, and much more. What would you like to know?' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    for (const [keyword, response] of Object.entries(CHATBOT_RESPONSES)) {
      if (lowerMessage.includes(keyword)) {
        return response;
      }
    }

    return CHATBOT_RESPONSES['default'];
  };

  const handleSendMessage = () => {
    if (input.trim() === '') return;

    const userMessage = input;
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setInput('');

    // Simulate bot response delay
    setTimeout(() => {
      const botResponse = getBotResponse(userMessage);
      setMessages(prev => [...prev, { role: 'bot', content: botResponse }]);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition flex items-center justify-center"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col z-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-2xl flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 bg-white rounded-full flex items-center justify-center">
            <MessageCircle className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold">LoanBot AI</h3>
            <p className="text-xs opacity-90">Online - Always here to help</p>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="p-1 hover:bg-white hover:bg-opacity-20 rounded-lg transition"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-lg ${
                msg.role === 'user'
                  ? 'bg-blue-600 text-white rounded-br-none'
                  : 'bg-white text-gray-900 border border-gray-200 rounded-bl-none'
              }`}
            >
              <p className="text-sm">{msg.content}</p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200 bg-white rounded-b-2xl">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
          />
          <button
            onClick={handleSendMessage}
            className="h-10 w-10 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center justify-center"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
