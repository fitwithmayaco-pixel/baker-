import React from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  ShieldAlert, 
  ChefHat, 
  Lock, 
  RotateCcw, 
  ArrowLeft, 
  LogOut, 
  Sparkles,
  ExternalLink
} from 'lucide-react';

export default function AdminRoute({ children }) {
  const { user, profile, isAdmin, loading, refreshProfile, signOut } = useAuth();
  const [isRefreshing, setIsRefreshing] = React.useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await refreshProfile();
    } finally {
      setTimeout(() => setIsRefreshing(false), 500);
    }
  };

  // 1. Loading State
  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-[#FCE7ED] border border-[#E8A6B8] flex items-center justify-center text-[#D94D7D] animate-bounce shadow-md">
          <ChefHat className="w-8 h-8 stroke-[1.8]" />
        </div>
        <p className="font-playfair text-lg font-bold text-[#4A322C]">
          Verifying Studio Security Clearance...
        </p>
        <p className="text-xs text-[#8B6258]">Checking administrator privileges</p>
      </div>
    );
  }

  // 2. Not Logged In -> Redirect to Login
  if (!user) {
    return <Navigate to="/login?redirect=/admin" replace />;
  }

  // 3. Logged In, but NOT an Admin (Customer role)
  if (!isAdmin) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-rose-200 shadow-luxury max-w-lg w-full text-center space-y-6 animate-fadeIn">
          
          <div className="w-16 h-16 mx-auto rounded-full bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center">
            <ShieldAlert className="w-8 h-8 stroke-[1.8]" />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-3 py-1 rounded-full">
              Access Restricted
            </span>
            <h2 className="font-playfair text-2xl sm:text-3xl font-extrabold text-[#4A322C]">
              Administrator Access Required
            </h2>
            <p className="text-xs sm:text-sm text-[#8B6258] leading-relaxed">
              You are currently signed in as <strong>{user.email}</strong>. This dashboard is exclusively reserved for Sweet Oven Studio management and head bakers.
            </p>
          </div>

          {/* Secure Advisory Box */}
          <div className="bg-[#FAF4ED] p-5 rounded-2xl border border-[#F5EADB] text-left text-xs text-[#4A322C] space-y-2">
            <p className="font-bold text-[#D94D7D] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Management Verification Note:
            </p>
            <p className="text-[#8B6258] leading-relaxed">
              If you have recently been granted administrator privileges by the studio owner, please click <strong>"Check Authorization Status"</strong> below to refresh your access credentials.
            </p>
          </div>

          {/* Actions */}
          <div className="space-y-3 pt-2">
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="w-full btn-pink-gradient py-3.5 rounded-2xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-soft-pink"
            >
              <RotateCcw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Verifying authorization...' : 'Check Authorization Status'}</span>
            </button>

            <div className="flex items-center justify-center gap-4 text-xs pt-1">
              <Link to="/" className="text-[#8B6258] hover:text-[#D94D7D] font-medium flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Store
              </Link>
              <span className="text-[#A7837A]">•</span>
              <button
                onClick={signOut}
                className="text-rose-600 hover:underline font-medium flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // 4. Role === 'admin' -> Full Access Granted!
  return children;
}
