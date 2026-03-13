import { useState, useRef } from 'react';
import type { Language } from '../data/translations';
import RAGConceptExplainer from './RAGConceptExplainer';

interface User {
  name: string;
  email: string;
}

interface UploadedPDF {
  id: string;
  name: string;
  uploadDate: string;
  size: number;
  extracted: string;
}

interface OfficialDashboardProps {
  language?: Language;
  user: User;
  onLogout: () => void;
}

export default function OfficialDashboard({ user, onLogout }: OfficialDashboardProps) {
  const [activeTab, setActiveTab] = useState<'upload' | 'manage' | 'queries'>('upload');
  const [uploadedPDFs, setUploadedPDFs] = useState<UploadedPDF[]>([
    {
      id: '1',
      name: 'PM-KISAN_Guidelines.pdf',
      uploadDate: '2024-01-15',
      size: 245,
      extracted: 'PM-KISAN scheme provides direct income support...'
    },
    {
      id: '2',
      name: 'MUDRA_Yojana_Handbook.pdf',
      uploadDate: '2024-01-14',
      size: 512,
      extracted: 'MUDRA loans up to Rs. 10 lakh for small business...'
    }
  ]);
  const [queries] = useState<any[]>([
    {
      id: '1',
      query: 'What are the eligibility criteria for PM-KISAN?',
      status: 'answered',
      date: '2024-01-16'
    },
    {
      id: '2',
      query: 'How to apply for MUDRA loan?',
      status: 'pending',
      date: '2024-01-15'
    }
  ]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [showRAGExplainer, setShowRAGExplainer] = useState(false);

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const files = e.dataTransfer.files;
    handleFileUpload(files);
  };

  const handleFileUpload = (files: FileList) => {
    Array.from(files).forEach((file) => {
      if (file.type === 'application/pdf') {
        const newPDF: UploadedPDF = {
          id: Date.now().toString(),
          name: file.name,
          uploadDate: new Date().toISOString().split('T')[0],
          size: Math.round(file.size / 1024),
          extracted: 'Processing PDF for RAG database...'
        };
        setUploadedPDFs((prev) => [newPDF, ...prev]);
      }
    });
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-slate-200 flex flex-col shadow-sm">
        <div className="p-6 border-b border-slate-200">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            Official Portal
          </h1>
          <p className="text-sm text-slate-500 mt-1">Scheme Management</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActiveTab('upload')}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all ${activeTab === 'upload'
              ? 'bg-purple-600 text-white shadow-md'
              : 'text-slate-600 hover:text-purple-600 hover:bg-slate-50'
              }`}
          >
            📄 Upload PDFs
          </button>
          <button
            onClick={() => setActiveTab('manage')}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all ${activeTab === 'manage'
              ? 'bg-purple-600 text-white shadow-md'
              : 'text-slate-600 hover:text-purple-600 hover:bg-slate-50'
              }`}
          >
            📚 Manage Documents
          </button>
          <button
            onClick={() => setActiveTab('queries')}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all ${activeTab === 'queries'
              ? 'bg-purple-600 text-white shadow-md'
              : 'text-slate-600 hover:text-purple-600 hover:bg-slate-50'
              }`}
          >
            💬 Citizen Queries
          </button>
        </nav>

        <div className="p-4 border-t border-slate-200">
          <div className="text-xs text-slate-500 mb-3">
            <p className="font-semibold text-slate-700">{user.name}</p>
            <p>{user.email}</p>
          </div>
          <button
            onClick={onLogout}
            className="w-full px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors text-sm font-medium border border-slate-200"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b border-slate-200 px-8 py-6">
          <h2 className="text-3xl font-bold text-slate-800">
            {activeTab === 'upload' && '📤 Upload Scheme PDFs'}
            {activeTab === 'manage' && '📚 Manage Documents'}
            {activeTab === 'queries' && '💬 Citizen Queries'}
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            {activeTab === 'upload' && 'Upload and index scheme documents for RAG retrieval'}
            {activeTab === 'manage' && `Total documents: ${uploadedPDFs.length}`}
            {activeTab === 'queries' && `Pending: ${queries.filter((q) => q.status === 'pending').length}`}
          </p>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          {/* Upload Tab */}
          {activeTab === 'upload' && (
            <div className="max-w-2xl">
              <div
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${dragActive
                  ? 'border-purple-500 bg-purple-500 bg-opacity-10'
                  : 'border-slate-600 hover:border-slate-500'
                  }`}
              >
                <div className="text-5xl mb-4">📄</div>
                <h3 className="text-xl font-bold text-slate-700 mb-2">
                  Drag and drop your PDF files here
                </h3>
                <p className="text-slate-500 mb-4">or click to browse</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="application/pdf"
                  onChange={(e) => handleFileUpload(e.target.files!)}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-6 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors font-medium"
                >
                  Browse Files
                </button>
              </div>

              <div className="mt-8">
                <h3 className="text-lg font-bold text-slate-700 mb-4">
                  Supported File Formats
                </h3>
                <ul className="text-slate-600 space-y-2">
                  <li>✓ PDF (.pdf) - Maximum 50 MB per file</li>
                  <li>✓ Scanned documents (OCR supported)</li>
                  <li>✓ Government scheme guidelines</li>
                  <li>✓ Official circulars and notices</li>
                </ul>
              </div>

              <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-between">
                <p className="text-sm text-blue-700 max-w-lg">
                  💡 <strong>Tip:</strong> Upload official scheme documents. The RAG system will index and allow instant retrieval of information.
                </p>
                <button
                  onClick={() => setShowRAGExplainer(true)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-bold transition-all shadow-md"
                >
                  Learn How RAG Works
                </button>
              </div>
            </div>
          )}

          {/* Manage Documents Tab */}
          {activeTab === 'manage' && (
            <div className="space-y-4">
              {uploadedPDFs.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-slate-500 text-lg">No documents uploaded yet</p>
                </div>
              ) : (
                uploadedPDFs.map((pdf) => (
                  <div key={pdf.id} className="bg-white rounded-lg p-4 border border-slate-200 hover:border-slate-300 transition-all shadow-sm">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-800">{pdf.name}</h4>
                        <p className="text-sm text-slate-500 mt-1">
                          Uploaded: {pdf.uploadDate} • Size: {pdf.size} KB
                        </p>
                        <p className="text-sm text-slate-700 mt-2">
                          Extracted: <span className="text-slate-500">{pdf.extracted.substring(0, 100)}...</span>
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-sm transition-colors border border-slate-200">
                          Preview
                        </button>
                        <button className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white rounded text-sm transition-colors">
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Queries Tab */}
          {activeTab === 'queries' && (
            <div className="space-y-4">
              {queries.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-slate-500 text-lg">No queries yet</p>
                </div>
              ) : (
                queries.map((query) => (
                  <div key={query.id} className="bg-white rounded-lg p-6 border border-slate-200 hover:border-slate-300 transition-all shadow-sm">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-semibold text-slate-800 flex-1">{query.query}</h4>
                      <span className={`px-3 py-1 rounded text-sm font-medium ${query.status === 'answered'
                        ? 'bg-green-600 text-green-100'
                        : 'bg-orange-600 text-orange-100'
                        }`}>
                        {query.status === 'answered' ? '✓ Answered' : '⏳ Pending'}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500">Query Date: {query.date}</p>
                    {query.status === 'pending' && (
                      <button className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm transition-colors font-medium">
                        Answer Query
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <RAGConceptExplainer
        isOpen={showRAGExplainer}
        onClose={() => setShowRAGExplainer(false)}
      />
    </div>
  );
}
