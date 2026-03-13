import type { Language } from '../data/translations';

interface RoleSelectionScreenProps {
  language: Language;
  onRoleSelect: (role: 'citizen' | 'official') => void;
}

export default function RoleSelectionScreen({ onRoleSelect }: RoleSelectionScreenProps) {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-50 flex items-center justify-center z-50">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6">
        <div className="text-center mb-16 animate-fadeIn">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent">
              Select Account Type
            </span>
          </h1>
          <p className="text-slate-600 text-lg">
            Choose whether you are a Government Official or a Citizen
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl w-full animate-fadeIn delay-200">
          <button
            onClick={() => onRoleSelect('citizen')}
            className="group relative p-8 rounded-2xl border-2 border-slate-200 bg-white hover:border-blue-500 transition-all duration-300 transform hover:scale-105 overflow-hidden shadow-sm hover:shadow-xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-transparent opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <div className="relative z-10 text-center">
              <div className="text-6xl mb-4">👤</div>
              <h2 className="text-2xl font-bold text-slate-800 mb-2">Citizen</h2>
              <p className="text-slate-500 text-sm mb-6">
                Search government schemes
              </p>
              <div className="space-y-2 text-left text-sm text-slate-600">
                <p>✓ Find relevant schemes</p>
                <p>✓ Check eligibility</p>
                <p>✓ Get application details</p>
              </div>
            </div>
          </button>
          <button
            onClick={() => onRoleSelect('official')}
            className="group relative p-8 rounded-2xl border-2 border-slate-200 bg-white hover:border-purple-500 transition-all duration-300 transform hover:scale-105 overflow-hidden shadow-sm hover:shadow-xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-transparent opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <div className="relative z-10 text-center">
              <div className="text-6xl mb-4">📄</div>
              <h2 className="text-2xl font-bold text-slate-800 mb-2">Government Official</h2>
              <p className="text-slate-500 text-sm mb-6">
                Upload and manage scheme PDFs
              </p>
              <div className="space-y-2 text-left text-sm text-slate-600">
                <p>✓ Upload scheme PDFs</p>
                <p>✓ Create RAG database</p>
                <p>✓ Answer citizen queries</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
