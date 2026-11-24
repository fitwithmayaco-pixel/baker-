import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { 
  ChefHat, 
  Lock, 
  Mail, 
  User, 
  ArrowRight, 
  ShieldCheck, 
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import confetti from 'canvas-confetti';

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { signIn, signUp } = useAuth();
  const { showToast } = useShop();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect destination if coming from a protected route (e.g. /admin)
  const queryParams = new URLSearchParams(location.search);
  const redirectPath = queryParams.get('redirect') || '/admin';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setIsSubmitting(true);

    try {
      if (isSignUp) {
        await signUp(email, password, fullName);
        setSuccessMsg(
          'Account created successfully! If email verification is enabled, please check your inbox.'
        );
        showToast('Account created! Please sign in.', 'success');
        setIsSignUp(false);
      } else {
        const result = await signIn(email, password);
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#E8A6B8', '#D94D7D', '#F7EBDD']
        });
        showToast(`Welcome back, ${result?.profile?.full_name || 'Baker'}! 🧁`, 'success');
        
        // If user is admin, send to admin or intended path, else home
        if (result?.profile?.role === 'admin') {
          navigate(redirectPath);
        } else {
          navigate('/');
        }
      }
    } catch (err) {
      setErrorMsg(err.message || 'An error occurred during authentication.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <Link to="/" className="inline-flex items-center gap-2 group">
            <div className="w-12 h-12 rounded-full bg-[#FCE7ED] border border-[#E8A6B8] flex items-center justify-center text-[#D94D7D] group-hover:scale-105 transition-transform shadow-xs">
              <ChefHat className="w-7 h-7 stroke-[1.8]" />
            </div>
          </Link>
          <div className="space-y-1">
            <h1 className="font-playfair text-3xl font-extrabold text-[#4A322C]">
              {isSignUp ? 'Join Sweet Oven Studio' : 'Welcome to Sweet Oven Studio'}
            </h1>
            <p className="text-xs sm:text-sm text-[#8B6258]">
              {isSignUp
                ? 'Create your customer account to save favorites and recipes.'
                : 'Sign in to access your account or studio admin panel.'}
            </p>
          </div>
        </div>

        {/* Auth Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#FCE7ED] shadow-luxury space-y-6">
          
          {/* Tab Switcher */}
          <div className="grid grid-cols-2 p-1 bg-[#FAF4ED] rounded-2xl border border-[#F5EADB] text-xs font-semibold">
            <button
              type="button"
              onClick={() => { setIsSignUp(false); setErrorMsg(''); setSuccessMsg(''); }}
              className={`py-2 rounded-xl transition-all ${
                !isSignUp
                  ? 'bg-white text-[#D94D7D] shadow-xs font-bold'
                  : 'text-[#8B6258] hover:text-[#4A322C]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setIsSignUp(true); setErrorMsg(''); setSuccessMsg(''); }}
              className={`py-2 rounded-xl transition-all ${
                isSignUp
                  ? 'bg-white text-[#D94D7D] shadow-xs font-bold'
                  : 'text-[#8B6258] hover:text-[#4A322C]'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Error / Success Alerts */}
          {errorMsg && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-2xl flex items-start gap-2 animate-fadeIn">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs rounded-2xl flex items-start gap-2 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
            
            {/* Full Name (Sign Up only) */}
            {isSignUp && (
              <div className="space-y-1">
                <label className="font-bold text-[#4A322C] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#D94D7D]" /> Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Emily Wilson"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF4ED] border border-[#F5EADB] focus:outline-none focus:border-[#D94D7D] text-[#4A322C]"
                />
              </div>
            )}

            {/* Email */}
            <div className="space-y-1">
              <label className="font-bold text-[#4A322C] flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#D94D7D]" /> Email Address
              </label>
              <input
                type="email"
                required
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF4ED] border border-[#F5EADB] focus:outline-none focus:border-[#D94D7D] text-[#4A322C]"
              />
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="font-bold text-[#4A322C] flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#D94D7D]" /> Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF4ED] border border-[#F5EADB] focus:outline-none focus:border-[#D94D7D] text-[#4A322C]"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full btn-pink-gradient py-3.5 rounded-2xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-soft-pink"
            >
              {isSubmitting ? (
                <span>Verifying credentials...</span>
              ) : (
                <>
                  <span>{isSignUp ? 'Create My Account' : 'Sign In'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

          </form>

          {/* Secure SSL Notice */}
          <div className="pt-4 border-t border-[#FAF4ED] flex items-center justify-center gap-2 text-xs text-[#8B6258]">
            <ShieldCheck className="w-4 h-4 text-[#D94D7D]" />
            <span>256-bit SSL encrypted secure authentication</span>
          </div>

        </div>

      </div>
    </div>
  );
}
