import { useState } from 'react';
import type { Language } from '../data/translations';
import { translate } from '../data/translations';

interface AuthScreenProps {
  language: Language;
  role: 'citizen' | 'official';
  onAuthSuccess: (user: { name: string; email: string }) => void;
}

export default function AuthScreen({ language, onAuthSuccess }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    rememberMe: false,
    agreeTerms: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!isLogin && !formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!isLogin && !formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!isLogin && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!isLogin && !formData.agreeTerms) {
      newErrors.agreeTerms = 'Please agree to terms and conditions';
    }

    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      onAuthSuccess({
        name: formData.fullName || formData.email.split('@')[0],
        email: formData.email,
      });
      setLoading(false);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-50 flex items-center justify-center z-50 px-4">
      {/* Background Animation */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
            <h2 className="text-2xl font-bold mb-1">
              {isLogin
                ? translate('auth.login', language)
                : translate('auth.signup', language)}
            </h2>
            <p className="text-blue-200 text-sm">
              {isLogin
                ? translate('auth.login_desc', language)
                : translate('auth.signup_desc', language)}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 space-y-4">
            {/* Full Name (Sign Up only) */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  {translate('auth.full_name', language)}
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg bg-slate-50 text-slate-900 border border-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${errors.fullName
                      ? 'focus:ring-red-500 border-red-500'
                      : 'focus:ring-blue-500'
                    }`}
                  placeholder="John Doe"
                />
                {errors.fullName && (
                  <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                )}
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                {translate('auth.email', language)}
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-lg bg-slate-50 text-slate-900 border border-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${errors.email
                    ? 'focus:ring-red-500 border-red-500'
                    : 'focus:ring-blue-500'
                  }`}
                placeholder="you@example.com"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Phone (Sign Up only) */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  {translate('auth.phone', language)}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg bg-slate-50 text-slate-900 border border-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${errors.phone
                      ? 'focus:ring-red-500 border-red-500'
                      : 'focus:ring-blue-500'
                    }`}
                  placeholder="+91 XXXXXXXXXX"
                />
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                )}
              </div>
            )}

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                {translate('auth.password', language)}
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-lg bg-slate-50 text-slate-900 border border-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${errors.password
                    ? 'focus:ring-red-500 border-red-500'
                    : 'focus:ring-blue-500'
                  }`}
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password (Sign Up only) */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  {translate('auth.confirm_password', language)}
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg bg-slate-50 text-slate-900 border border-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${errors.confirmPassword
                      ? 'focus:ring-red-500 border-red-500'
                      : 'focus:ring-blue-500'
                    }`}
                  placeholder="••••••••"
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
                )}
              </div>
            )}

            {/* Checkboxes */}
            {isLogin && (
              <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="w-4 h-4 rounded bg-slate-50 border-slate-300 text-blue-600 cursor-pointer"
                />
                {translate('auth.remember_me', language)}
              </label>
            )}

            {!isLogin && (
              <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  className="w-4 h-4 rounded bg-slate-50 border-slate-300 text-blue-600 cursor-pointer"
                />
                {translate('auth.terms', language)}
              </label>
            )}

            {errors.agreeTerms && (
              <p className="text-red-500 text-xs">{errors.agreeTerms}</p>
            )}

            {/* Forgot Password (Login only) */}
            {isLogin && (
              <div className="text-right">
                <button
                  type="button"
                  className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                >
                  {translate('auth.forgot_password', language)}
                </button>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg font-semibold text-white transition-all duration-300 mt-6 ${loading
                  ? 'bg-slate-700 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400'
                }`}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-200"></div>
                </div>
              ) : isLogin ? (
                translate('auth.login', language)
              ) : (
                translate('auth.signup', language)
              )}
            </button>

            {/* Alternative Login */}
            {isLogin && (
              <>
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-slate-500">or</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="w-full py-3 rounded-lg border border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                >
                  <span>🔐</span>
                  {translate('auth.sign_in_with_aadhar', language)}
                </button>
              </>
            )}
          </form>

          {/* Toggle Button */}
          <div className="px-8 pb-6 text-center">
            <p className="text-slate-500 text-sm">
              {isLogin
                ? translate('auth.no_account', language)
                : translate('auth.have_account', language)}
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setErrors({});
                  setFormData({
                    fullName: '',
                    email: '',
                    phone: '',
                    password: '',
                    confirmPassword: '',
                    rememberMe: false,
                    agreeTerms: false,
                  });
                }}
                className="text-blue-400 hover:text-blue-300 font-semibold ml-1 transition-colors"
              >
                {isLogin
                  ? translate('auth.signup', language)
                  : translate('auth.login', language)}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
