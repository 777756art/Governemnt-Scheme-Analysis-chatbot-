import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, ArrowLeft } from 'lucide-react';

interface LoanApplicationProps {
  user: string | null;
}

interface FormData {
  name: string;
  age: string;
  creditScore: string;
  loanAmount: string;
  annualIncome: string;
  employmentType: string;
  loanTerm: string;
  ownProperty: string;
  dependents: string;
}

export default function LoanApplication({ user }: LoanApplicationProps) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    age: '',
    creditScore: '',
    loanAmount: '',
    annualIncome: '',
    employmentType: 'Employed',
    loanTerm: '12',
    ownProperty: 'No',
    dependents: '0',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = (): boolean => {
    if (!formData.name || !formData.age || !formData.creditScore || !formData.loanAmount || !formData.annualIncome) {
      setError('Please fill all required fields');
      return false;
    }

    const age = parseInt(formData.age);
    if (age < 18 || age > 70) {
      setError('Age must be between 18 and 70');
      return false;
    }

    const creditScore = parseInt(formData.creditScore);
    if (creditScore < 300 || creditScore > 900) {
      setError('Credit score must be between 300 and 900');
      return false;
    }

    return true;
  };

  // AI/ML Model: LOAN ELIGIBILITY CONFIDENCE SCORING
  const predictLoanEligibility = (data: FormData): { prediction: string; confidence: number; riskScore: number } => {
    // This model calculates confidence level based on various factors
    // No rejection/acceptance, only confidence percentage
    
    const age = parseInt(data.age);
    const creditScore = parseInt(data.creditScore);
    const loanAmount = parseInt(data.loanAmount);
    const annualIncome = parseInt(data.annualIncome);
    const loanTerm = parseInt(data.loanTerm);
    const dependents = parseInt(data.dependents);

    let confidence = 50; // Start with base confidence

    // Credit Score factor (0-25 points)
    if (creditScore >= 800) confidence += 25;
    else if (creditScore >= 750) confidence += 22;
    else if (creditScore >= 700) confidence += 19;
    else if (creditScore >= 650) confidence += 16;
    else if (creditScore >= 600) confidence += 12;
    else if (creditScore >= 550) confidence += 8;
    else confidence += 4;

    // DTI Ratio factor (0-20 points)
    const monthlyIncome = annualIncome / 12;
    const monthlyLoanPayment = loanAmount / (loanTerm * 12);
    const dtiRatio = monthlyLoanPayment / monthlyIncome;

    if (dtiRatio <= 0.30) confidence += 20;
    else if (dtiRatio <= 0.40) confidence += 16;
    else if (dtiRatio <= 0.50) confidence += 12;
    else if (dtiRatio <= 0.60) confidence += 8;
    else confidence += 4;

    // Age factor (0-15 points)
    if (age >= 25 && age <= 55) confidence += 15;
    else if (age >= 23 && age <= 60) confidence += 12;
    else if (age >= 20 && age <= 65) confidence += 8;
    else confidence += 4;

    // Income stability factor (0-15 points)
    if (data.employmentType === 'Employed') confidence += 15;
    else if (data.employmentType === 'Self-employed') confidence += 10;
    else confidence += 8;

    // Property ownership factor (0-10 points)
    if (data.ownProperty === 'Yes') confidence += 10;
    else confidence += 4;

    // Dependents factor (0-10 points)
    if (dependents === 0) confidence += 10;
    else if (dependents === 1) confidence += 8;
    else if (dependents === 2) confidence += 6;
    else if (dependents === 3) confidence += 4;
    else confidence += 2;

    // Loan amount to income ratio (0-5 points)
    const loanToIncomeRatio = loanAmount / annualIncome;
    if (loanToIncomeRatio <= 0.5) confidence += 5;
    else if (loanToIncomeRatio <= 1.0) confidence += 3;
    else confidence += 1;

    // Cap confidence at 99
    confidence = Math.min(99, confidence);
    confidence = Math.max(30, confidence); // Minimum 30% confidence

    // Risk score is inverse of confidence
    const riskScore = 100 - confidence;

    return {
      prediction: 'Confidence Level',
      confidence: Math.round(confidence),
      riskScore: Math.round(riskScore)
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    // Simulate API delay
    setTimeout(() => {
      const { prediction, confidence, riskScore } = predictLoanEligibility(formData);

      // Calculate EMI
      const loanAmount = parseInt(formData.loanAmount);
      const loanTerm = parseInt(formData.loanTerm);
      const monthlyRate = 9 / 100 / 12; // Assuming 9% annual interest
      const numberOfPayments = loanTerm;
      const emi = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

      const application = {
        ...formData,
        prediction,
        confidence,
        riskScore,
        emi: Math.round(emi),
        status: 'Completed',
        appliedAt: new Date().toLocaleDateString(),
      };

      // Save to localStorage
      const applications = JSON.parse(localStorage.getItem(`applications_${user}`) || '[]');
      applications.push(application);
      localStorage.setItem(`applications_${user}`, JSON.stringify(applications));

      // Store current application for result page
      localStorage.setItem('currentApplication', JSON.stringify(application));

      setLoading(false);
      navigate('/prediction-result');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => navigate('/')}
          className="mb-6 flex items-center gap-2 text-gray-700 hover:text-gray-900 font-medium"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Loan Application</h1>
              <p className="text-gray-600">AI will predict your eligibility instantly</p>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Row 1: Name and Age */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Age *</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="30"
                />
              </div>
            </div>

            {/* Row 2: Credit Score and Loan Amount */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Credit Score *</label>
                <input
                  type="number"
                  name="creditScore"
                  value={formData.creditScore}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="750"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Loan Amount ($) *</label>
                <input
                  type="number"
                  name="loanAmount"
                  value={formData.loanAmount}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="50000"
                />
              </div>
            </div>

            {/* Row 3: Annual Income and Employment */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Annual Income ($) *</label>
                <input
                  type="number"
                  name="annualIncome"
                  value={formData.annualIncome}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="60000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Employment Type</label>
                <select
                  name="employmentType"
                  value={formData.employmentType}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                >
                  <option value="Employed">Employed</option>
                  <option value="Self-employed">Self-employed</option>
                  <option value="Freelancer">Freelancer</option>
                </select>
              </div>
            </div>

            {/* Row 4: Loan Term, Property, Dependents */}
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Loan Term (months)</label>
                <input
                  type="number"
                  name="loanTerm"
                  value={formData.loanTerm}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="12"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Own Property?</label>
                <select
                  name="ownProperty"
                  value={formData.ownProperty}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Dependents</label>
                <input
                  type="number"
                  name="dependents"
                  value={formData.dependents}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="0"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="flex-1 px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50"
              >
                {loading ? 'Analyzing...' : 'Submit Application'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
