import { useState } from 'react';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';

interface LoginSignupProps {
  onLogin: (username: string) => void;
}

export default function LoginSignup({ onLogin }: LoginSignupProps) {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.username || !formData.password) {
      setError('Please fill all fields');
      return;
    }

    if (isSignup && !formData.email) {
      setError('Please enter email');
      return;
    }

    if (isSignup && formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    // Save user data to localStorage
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    
    if (isSignup) {
      if (users[formData.username]) {
        setError('Username already exists');
        return;
      }
      users[formData.username] = { email: formData.email, password: formData.password };
      localStorage.setItem('users', JSON.stringify(users));
    } else {
      if (!users[formData.username] || users[formData.username].password !== formData.password) {
        setError('Invalid credentials');
        return;
      }
    }

    onLogin(formData.username);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 mb-4">
            <Lock className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">LoanBot AI</h1>
          <p className="text-gray-600 mt-2">AI-Powered Loan Prediction System</p>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="Enter username"
              />
            </div>
          </div>

          {isSignup && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="Enter email"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="Enter password"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2.5 rounded-lg font-semibold hover:shadow-lg transition duration-200 flex items-center justify-center gap-2"
          >
            {isSignup ? 'Sign Up' : 'Login'} <ArrowRight className="h-5 w-5" />
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-200 text-center">
          <p className="text-gray-600 text-sm">
            {isSignup ? 'Already have an account?' : "Don't have an account?"}
            <button
              onClick={() => {
                setIsSignup(!isSignup);
                setError('');
                setFormData({ username: '', email: '', password: '' });
              }}
              className="text-blue-600 font-semibold ml-1 hover:text-blue-700"
            >
              {isSignup ? 'Login' : 'Sign Up'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
