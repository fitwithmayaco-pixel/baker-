import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check current session & fetch profile from Supabase
  const fetchUserProfile = async (userId, userEmail) => {
    if (!isSupabaseConfigured) {
      const savedMock = localStorage.getItem('sweetoven_auth_mock');
      if (savedMock) {
        try {
          const parsed = JSON.parse(savedMock);
          setProfile(parsed);
          return parsed;
        } catch (e) {}
      }
      return null;
    }

    try {
      // 1. Try querying by primary key `id`
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (data) {
        setProfile(data);
        return data;
      }

      // 2. Fallback: Try querying by email if id didn't match
      if (userEmail) {
        const { data: dataByEmail } = await supabase
          .from('profiles')
          .select('*')
          .eq('email', userEmail)
          .maybeSingle();

        if (dataByEmail) {
          setProfile(dataByEmail);
          return dataByEmail;
        }
      }

      // 3. Fallback: If no profile exists yet, create one
      const newProfile = {
        id: userId,
        email: userEmail,
        full_name: userEmail?.split('@')[0] || 'Baker',
        role: 'customer'
      };
      
      const { data: inserted, error: insertError } = await supabase
        .from('profiles')
        .insert(newProfile)
        .select()
        .maybeSingle();

      if (!insertError && inserted) {
        setProfile(inserted);
        return inserted;
      } else {
        setProfile(newProfile);
        return newProfile;
      }
    } catch (err) {
      return null;
    }
  };

  useEffect(() => {
    let mounted = true;

    async function initAuth() {
      if (!isSupabaseConfigured) {
        const savedMock = localStorage.getItem('sweetoven_auth_mock');
        if (savedMock) {
          try {
            const parsed = JSON.parse(savedMock);
            setUser({ id: parsed.id, email: parsed.email });
            setProfile(parsed);
          } catch (e) {}
        }
        setLoading(false);
        return;
      }

      try {
        const { data: { session } } = await supabase.auth.getSession();
        
        if (mounted) {
          if (session?.user) {
            setUser(session.user);
            await fetchUserProfile(session.user.id, session.user.email);
          } else {
            setUser(null);
            setProfile(null);
          }
        }
      } catch (err) {
        // Silent handling for clean console
      } finally {
        if (mounted) setLoading(false);
      }

      // Listen for live auth state changes
      const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
        if (!mounted) return;
        if (session?.user) {
          setUser(session.user);
          await fetchUserProfile(session.user.id, session.user.email);
        } else {
          setUser(null);
          setProfile(null);
        }
        setLoading(false);
      });

      return () => {
        subscription?.unsubscribe();
      };
    }

    initAuth();

    return () => {
      mounted = false;
    };
  }, []);

  // Sign In
  const signIn = async (email, password) => {
    localStorage.removeItem('sweetoven_auth_mock');
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured yet in .env');
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    if (data?.user) {
      setUser(data.user);
      const userProfile = await fetchUserProfile(data.user.id, data.user.email);
      return { user: data.user, profile: userProfile };
    }
  };

  // Sign Up
  const signUp = async (email, password, fullName) => {
    localStorage.removeItem('sweetoven_auth_mock');
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured yet in .env');
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName || email.split('@')[0],
        },
      },
    });

    if (error) throw error;
    return data;
  };

  // Sign Out
  const signOut = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem('sweetoven_auth_mock');
    setUser(null);
    setProfile(null);
  };

  // Refresh profile (called when clicking "Refresh Now" on Access Restricted screen)
  const refreshProfile = async () => {
    if (user?.id) {
      const updated = await fetchUserProfile(user.id, user.email);
      return updated;
    }
  };

  // Quick Mock Switcher (used in dev)
  const setMockRole = (role, email = 'admin@sweetovenstudio.com') => {
    const mockUser = {
      id: 'mock-admin-id-12345',
      email: email,
      full_name: role === 'admin' ? 'Studio Head Baker (Admin)' : 'Valued Customer',
      role: role
    };
    localStorage.setItem('sweetoven_auth_mock', JSON.stringify(mockUser));
    setUser({ id: mockUser.id, email: mockUser.email });
    setProfile(mockUser);
  };

  const isAdmin = profile?.role === 'admin';

  return (
    <AuthContext.Provider value={{
      user,
      profile,
      role: profile?.role || 'customer',
      isAdmin,
      loading,
      signIn,
      signUp,
      signOut,
      refreshProfile,
      isSupabaseConfigured,
      setMockRole
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
