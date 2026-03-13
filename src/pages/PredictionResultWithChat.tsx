import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, TrendingUp, Send } from 'lucide-react';

interface PredictionResultProps {
  user?: string | null;
}

interface ChatMessage {
  type: 'user' | 'bot';
  message: string;
  timestamp: Date;
}

const CHATBOT_RESPONSES: { [key: string]: string } = {
  'confidence': 'Your confidence level shows how likely you are to successfully get approved based on your financial profile. Higher confidence = better chances!',
  'credit score': 'Your credit score is crucial! We recommend: (1) Pay all bills on time, (2) Reduce credit card balances, (3) Avoid new credit inquiries. Target: 750+ for better approval chances.',
  'improve': 'To improve your confidence score: (1) Increase credit score, (2) Reduce debt-to-income ratio, (3) Improve employment stability, (4) Acquire property/assets.',
  'loan eligibility': 'Our system evaluates: (1) Credit score, (2) DTI ratio, (3) Age, (4) Employment type, (5) Property ownership, (6) Dependents.',
  'emi': 'EMI (Equated Monthly Installment) = Monthly loan payment calculated based on amount, term, and interest rate. Our model considers your monthly EMI capacity.',
  'reapply': 'You can reapply anytime! Work on improving your financial metrics for better confidence scores in future applications.',
  'employment': 'Stable employment is critical. Full-time employment is preferred. Self-employed must show consistent income history.',
  'property': 'Owning property significantly improves your confidence score as it provides financial security.',
  'income': 'Higher income improves your confidence. DTI = Monthly Payment / Monthly Income. Keep it under 36% for best results.',
  'debt': 'Reduce existing debts before applying. This improves your confidence score and DTI ratio.',
  'age': 'Ages 25-55 receive optimal consideration. Younger or older applicants have different risk profiles.',
  'dependents': 'Each dependent affects your financial obligations and confidence score.',
  'risk': 'Risk score is the inverse of confidence. Lower risk = higher confidence = better approval chances.',
  'next': 'Next steps: Monitor your confidence score, work on improvements, and reapply when ready!',
  'default': 'I can help with: understanding your confidence score, improving your profile, EMI calculation, employment details, and more!',
};

export default function PredictionResultWithChat({}: PredictionResultProps) {
  const navigate = useNavigate();
  const [application, setApplication] = useState<any>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('currentApplication');
    if (saved) {
      const appData = JSON.parse(saved);
      setApplication(appData);
      setChatMessages([
        {
          type: 'bot',
          message: `Hello! I'm your AI Loan Assistant. Your loan application for $${parseInt(appData.loanAmount).toLocaleString()} has been analyzed. Your confidence level is ${appData.confidence}%, which indicates your likelihood of approval. Ask me anything about your application!`,
          timestamp: new Date(),
        },
      ]);
    } else {
      navigate('/loan-application');
    }
  }, [navigate]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const getBotResponse = (userMessage: string): string => {
    const lower = userMessage.toLowerCase();
    
    for (const [key, response] of Object.entries(CHATBOT_RESPONSES)) {
      if (lower.includes(key)) {
        return response;
      }
    }
    
    return CHATBOT_RESPONSES['default'];
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const newUserMessage: ChatMessage = {
      type: 'user',
      message: userInput,
      timestamp: new Date(),
    };
    setChatMessages(prev => [...prev, newUserMessage]);
    setUserInput('');
    setLoading(true);

    setTimeout(() => {
      const botResponse = getBotResponse(userInput);
      const newBotMessage: ChatMessage = {
        type: 'bot',
        message: botResponse,
        timestamp: new Date(),
      };
      setChatMessages(prev => [...prev, newBotMessage]);
      setLoading(false);
    }, 400);
  };

  if (!application) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  const confidenceColor = application.confidence >= 70 ? 'green' : application.confidence >= 50 ? 'blue' : 'orange';
  const confidenceBg = application.confidence >= 70 ? 'from-green-50 to-green-100' : application.confidence >= 50 ? 'from-blue-50 to-blue-100' : 'from-orange-50 to-orange-100';
  const confidenceText = application.confidence >= 70 ? 'text-green-600' : application.confidence >= 50 ? 'text-blue-600' : 'text-orange-600';

  const downloadReport = () => {
    const content = `LOAN ANALYSIS REPORT
Applicant: ${application.name}
Date: ${application.appliedAt}

PERSONAL INFORMATION
Age: ${application.age}
Employment: ${application.employmentType}
Own Property: ${application.ownProperty}
Dependents: ${application.dependents}

FINANCIAL INFORMATION
Annual Income: $${parseInt(application.annualIncome).toLocaleString()}
Credit Score: ${application.creditScore}
Loan Amount: $${parseInt(application.loanAmount).toLocaleString()}
Loan Term: ${application.loanTerm} months
Monthly EMI: $${application.emi.toLocaleString()}

PREDICTION ANALYSIS
Confidence Level: ${application.confidence}%
Risk Score: ${application.riskScore}%

WHAT THIS MEANS
Confidence Level: Your likelihood of approval based on comprehensive analysis of your financial profile.
Risk Score: The inverse metric showing lending risk (100% - Confidence%).

RECOMMENDATIONS FOR IMPROVEMENT
- Build credit score above 750 (currently ${application.creditScore})
- Maintain debt-to-income ratio below 36%
- Ensure stable employment
- Increase savings and emergency fund
- Consider acquiring property/assets

NEXT STEPS
You can reapply anytime to improve your confidence score. Each financial improvement will increase your eligibility confidence.

Generated by LoanBot AI - Intelligent Lending System`;

    const link = document.createElement('a');
    link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(content);
    link.download = `loan-analysis-${application.name}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => navigate('/')}
          className="mb-6 flex items-center gap-2 text-gray-700 hover:text-gray-900 font-medium"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Dashboard
        </button>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className={`p-12 text-center border-b-4 bg-gradient-to-r ${confidenceBg}`}>
                <div className="flex justify-center mb-4"><TrendingUp className={`h-16 w-16 ${confidenceText}`} /></div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">ANALYSIS COMPLETE</h1>
                <p className="text-gray-600 text-lg">Your loan application has been analyzed by our AI/ML model.</p>
              </div>

              <div className="p-8">
                <div className="grid md:grid-cols-3 gap-4 mb-8">
                  <div className={`p-4 bg-gradient-to-br ${confidenceBg} rounded-lg`}>
                    <p className="text-gray-600 text-sm font-medium">Confidence Level</p>
                    <p className={`text-3xl font-bold ${confidenceText} mt-1`}>{application.confidence}%</p>
                    <p className="text-xs text-gray-600 mt-1">Likelihood of Approval</p>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-lg">
                    <p className="text-gray-600 text-sm font-medium">Risk Score</p>
                    <p className="text-3xl font-bold text-red-600 mt-1">{application.riskScore}%</p>
                    <p className="text-xs text-gray-600 mt-1">Lending Risk Level</p>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
                    <p className="text-gray-600 text-sm font-medium">Monthly EMI</p>
                    <p className="text-3xl font-bold text-orange-600 mt-1">${application.emi.toLocaleString()}</p>
                    <p className="text-xs text-gray-600 mt-1">Estimated Payment</p>
                  </div>
                </div>

                <div className="mb-8 border-t border-gray-200 pt-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Application Details</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-gray-600 text-sm">Applicant Name</p>
                      <p className="text-lg font-semibold text-gray-900">{application.name}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Age</p>
                      <p className="text-lg font-semibold text-gray-900">{application.age} years</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Credit Score</p>
                      <p className="text-lg font-semibold text-gray-900">{application.creditScore}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Loan Amount</p>
                      <p className="text-lg font-semibold text-gray-900">${parseInt(application.loanAmount).toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Annual Income</p>
                      <p className="text-lg font-semibold text-gray-900">${parseInt(application.annualIncome).toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Employment Type</p>
                      <p className="text-lg font-semibold text-gray-900">{application.employmentType}</p>
                    </div>
                  </div>
                </div>

                <div className={`border-2 rounded-lg p-6 mb-6 ${confidenceColor === 'green' ? 'bg-green-50 border-green-200' : confidenceColor === 'blue' ? 'bg-blue-50 border-blue-200' : 'bg-orange-50 border-orange-200'}`}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Understanding Your Confidence Level</h3>
                  <p className="text-gray-700 mb-3">
                    {application.confidence >= 80 ? 'Excellent! Your financial profile shows strong approval potential.' :
                     application.confidence >= 60 ? 'Good! Your profile is favorable, but there are opportunities for improvement.' :
                     application.confidence >= 40 ? 'Fair! There are several areas you can improve to increase your approval chances.' :
                     'Your profile needs significant improvements to increase approval likelihood.'}
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Confidence Level: Higher percentage indicates better approval chances</li>
                    <li>• Risk Score: Lower is better (inverse of confidence)</li>
                    <li>• Based on: Credit score, income, DTI, employment, assets, and dependents</li>
                    <li>• You can reapply anytime to improve your score</li>
                  </ul>
                </div>

                <button
                  onClick={downloadReport}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-900 rounded-lg font-semibold hover:bg-gray-200 transition"
                >
                  <Download className="h-5 w-5" />
                  Download Report
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg h-screen lg:h-auto lg:max-h-[800px] flex flex-col">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-2xl">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🤖</span>
                  <div>
                    <h3 className="font-semibold">LoanBot AI</h3>
                    <p className="text-xs text-blue-100">Your Analysis Assistant</p>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-xs px-4 py-3 rounded-lg ${
                        msg.type === 'user'
                          ? 'bg-blue-600 text-white rounded-br-none'
                          : 'bg-white text-gray-900 border border-gray-200 rounded-bl-none'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{msg.message}</p>
                      <p className={`text-xs mt-1 ${msg.type === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-white text-gray-900 border border-gray-200 px-4 py-3 rounded-lg rounded-bl-none">
                      <p className="text-sm text-gray-500">Typing...</p>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="border-t border-gray-200 p-4 bg-white rounded-b-2xl">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="Ask me anything..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                    disabled={loading}
                  />
                  <button
                    type="submit"
                    disabled={loading || !userInput.trim()}
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition disabled:opacity-50 flex items-center justify-center"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
                <p className="text-xs text-gray-500 mt-2 text-center">Ask: confidence, credit score, improve, emi</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
