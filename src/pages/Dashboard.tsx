import { useState } from 'react';
import { LogOut, FileText, MessageCircle, TrendingUp, BarChart3, Award, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Chatbot from '../components/Chatbot';

interface DashboardProps {
  user: string | null;
  onLogout: () => void;
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  const navigate = useNavigate();
  const [showChat, setShowChat] = useState(false);
  const [selectedTab, setSelectedTab] = useState('applications');

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const handleNewApplication = () => {
    navigate('/loan-application');
  };

  // Get user's applications
  const applications = JSON.parse(localStorage.getItem(`applications_${user}`) || '[]');

  // Calculate statistics
  const totalApplications = applications.length;
  const rejectedCount = applications.filter((app: any) => app.status === 'Rejected').length;
  const approvedCount = applications.filter((app: any) => app.status === 'Approved').length;
  const averageConfidence = totalApplications > 0 
    ? Math.round(applications.reduce((sum: number, app: any) => sum + app.confidence, 0) / totalApplications)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Welcome, {user}! 👋</h1>
            <p className="text-gray-600 mt-1">AI-Powered Loan Prediction System</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Statistics Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Applications</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{totalApplications}</p>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>

          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Rejected</p>
                <p className="text-3xl font-bold text-red-600 mt-1">{rejectedCount}</p>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>

          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Avg. Confidence</p>
                <p className="text-3xl font-bold text-orange-600 mt-1">{averageConfidence}%</p>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <Award className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>

          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Avg. Risk Score</p>
                <p className="text-3xl font-bold text-purple-600 mt-1">{totalApplications > 0 ? Math.round(applications.reduce((sum: number, app: any) => sum + app.riskScore, 0) / totalApplications) : 0}%</p>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <button
            onClick={handleNewApplication}
            className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer group"
          >
            <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">New Application</h3>
            <p className="text-gray-600 text-sm mt-1">Apply for a loan with AI prediction</p>
          </button>

          <button
            onClick={() => setShowChat(!showChat)}
            className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer group"
          >
            <div className="h-12 w-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <MessageCircle className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Chat with AI</h3>
            <p className="text-gray-600 text-sm mt-1">Ask about loan eligibility</p>
          </button>

          <button
            onClick={() => setSelectedTab('analytics')}
            className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer group"
          >
            <div className="h-12 w-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Analytics</h3>
            <p className="text-gray-600 text-sm mt-1">View your loan statistics</p>
          </button>
        </div>

        {/* Chatbot */}
        {showChat && <Chatbot />}

        {/* Tab Content */}
        <div className="bg-white rounded-xl shadow p-6">
          {selectedTab === 'applications' && (
            <>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Applications</h2>
              {applications.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-600 mb-4">No applications yet</p>
                  <button
                    onClick={handleNewApplication}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    Create Your First Application
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {applications.map((app: any, idx: number) => (
                    <div key={idx} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{app.name}</p>
                          <p className="text-sm text-gray-600">Loan Amount: ${parseInt(app.loanAmount).toLocaleString()}</p>
                          <p className="text-sm text-gray-600">Applied: {app.appliedAt}</p>
                        </div>
                        <div className="text-right">
                          <p className={`text-lg font-bold ${app.status === 'Approved' ? 'text-green-600' : 'text-red-600'}`}>
                            {app.prediction}
                          </p>
                          <p className="text-xs text-gray-600">Confidence: {app.confidence}%</p>
                          <p className="text-xs text-gray-600">Risk: {app.riskScore}%</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {selectedTab === 'analytics' && (
            <>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Analytics & Insights</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-4">Application Status</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Rejected</span>
                      <div className="w-48 bg-gray-300 rounded-full h-2">
                        <div className="bg-red-600 h-2 rounded-full" style={{ width: totalApplications > 0 ? `${(rejectedCount / totalApplications) * 100}%` : '0%' }}></div>
                      </div>
                      <span className="text-gray-700 font-semibold">{rejectedCount}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Approved</span>
                      <div className="w-48 bg-gray-300 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: totalApplications > 0 ? `${(approvedCount / totalApplications) * 100}%` : '0%' }}></div>
                      </div>
                      <span className="text-gray-700 font-semibold">{approvedCount}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-4">Financial Summary</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Total Requested</span>
                      <span className="font-semibold text-gray-900">${applications.reduce((sum: number, app: any) => sum + parseInt(app.loanAmount), 0).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Avg. Loan Amount</span>
                      <span className="font-semibold text-gray-900">${totalApplications > 0 ? Math.round(applications.reduce((sum: number, app: any) => sum + parseInt(app.loanAmount), 0) / totalApplications).toLocaleString() : 0}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Total EMI (Monthly)</span>
                      <span className="font-semibold text-gray-900">${applications.reduce((sum: number, app: any) => sum + app.emi, 0).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
