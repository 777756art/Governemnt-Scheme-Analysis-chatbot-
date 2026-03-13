interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  onStateSchemes?: () => void;
  onRAGExplainer?: () => void;
}

export default function Header({ sidebarOpen, setSidebarOpen, onStateSchemes, onRAGExplainer }: HeaderProps) {
  return (
    <div className="border-b border-slate-200 bg-white px-6 py-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-slate-500 hover:text-slate-700 transition-colors p-1"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Government Scheme Assistant
            </h1>
            <p className="text-xs text-slate-500">India & Tamil Nadu Schemes</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onRAGExplainer}
            className="hidden sm:flex items-center gap-2 px-3 py-2 bg-blue-50 border border-blue-100 hover:bg-blue-100 rounded-lg text-blue-600 hover:text-blue-700 transition-colors text-sm font-medium"
            title="How it works (RAG)"
          >
            <span>ℹ️</span>
            <span className="hidden md:inline">How it works</span>
          </button>
          <button
            onClick={onStateSchemes}
            className="hidden sm:flex items-center gap-2 px-3 py-2 bg-orange-50 border border-orange-100 hover:bg-orange-100 rounded-lg text-orange-600 hover:text-orange-700 transition-colors text-sm font-medium"
          >
            <span>🗺️</span>
            <span className="hidden md:inline">State Schemes</span>
          </button>
          <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-slate-100 rounded-lg border border-slate-200">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-xs text-slate-600">Online & Ready</span>
          </div>
          <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 hover:text-slate-900 transition-colors text-sm font-medium border border-slate-200">
            <span>👤</span>
            <span className="hidden md:inline">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
