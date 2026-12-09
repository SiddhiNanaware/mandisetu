import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { supabase } from '../services/supabase';
import { farmerProfileService } from '../services/farmerProfileService';

// Demo Role Profiles for FPO / Buyer prototype exploration (and guest fallback)
export const DEMO_PROFILES = {
  farmer: {
    role: 'farmer',
    name: 'Ramesh Pawar',
    subtitle: 'Demo Farmer Profile',
    location: 'Narayangaon, Tal. Junnar, Pune (Maharashtra)',
    fpoAffiliation: 'Shivneri Farmer Producer Co. Ltd.',
    preferredCrops: ['onion', 'tomato', 'soybean'],
    landHoldingNote: '4.5 Acres (Irrigated Demo Profile)',
    isDemoAuth: true,
  },
  fpo: {
    role: 'fpo',
    name: 'Shivneri Farmer Producer Co. Ltd.',
    coordinator: 'Anjali Kulkarni (Demo FPO Coordinator)',
    subtitle: 'Demo FPO Profile',
    location: 'Junnar & Ambegaon Cluster, Pune (Maharashtra)',
    memberCount: 340,
    preferredCrops: ['onion', 'tomato', 'grapes'],
    isDemoAuth: true,
  },
  buyer: {
    role: 'buyer',
    name: 'Sahyadri Fresh Exports Pvt. Ltd.',
    contactPerson: 'Rajesh Deshmukh',
    subtitle: 'Demo Buyer Profile (Not Live Verified)',
    location: 'Navi Mumbai & Pune Hub, Maharashtra',
    verificationStatus: 'Demo Buyer',
    preferredCrops: ['onion', 'grapes', 'pomegranate'],
    isDemoAuth: true,
  },
};

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [farmerDbProfile, setFarmerDbProfile] = useState(null);
  const [profileSyncError, setProfileSyncError] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [role, setRole] = useState('farmer');
  const [isDemoSignedIn, setIsDemoSignedIn] = useState(true);
  const [customUserName, setCustomUserName] = useState('');

  // Prevent concurrent duplicate inserts when onAuthStateChange & signUp/signIn fire together
  const syncInFlightRef = useRef(new Map());

  const syncFarmerProfile = useCallback(async (authUser, explicitFields = null) => {
    if (!authUser?.id) {
      setFarmerDbProfile(null);
      setProfileSyncError(null);
      return { profile: null, error: null };
    }

    const existingPromise = syncInFlightRef.current.get(authUser.id);
    if (existingPromise && !explicitFields) {
      return existingPromise;
    }

    const runSync = (async () => {
      const res = await farmerProfileService.createOwnProfileIfMissing(authUser, explicitFields || {});
      if (res.profile) {
        setFarmerDbProfile(res.profile);
        setProfileSyncError(null);
      } else if (res.error) {
        setProfileSyncError(res.error.message || 'Could not save or load farmer profile row.');
      }
      return res;
    })();

    syncInFlightRef.current.set(authUser.id, runSync);
    try {
      return await runSync;
    } finally {
      syncInFlightRef.current.delete(authUser.id);
    }
  }, []);

  useEffect(() => {
    let mounted = true;

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!mounted) return;
        if (!error && data?.session) {
          setSession(data.session);
          setRole('farmer');
          syncFarmerProfile(data.session.user);
        }
        setAuthLoading(false);
      })
      .catch(() => {
        if (mounted) setAuthLoading(false);
      });

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession);
      if (nextSession?.user) {
        setRole('farmer');
        syncFarmerProfile(nextSession.user);
      } else {
        setFarmerDbProfile(null);
        setProfileSyncError(null);
      }
      setAuthLoading(false);
    });

    return () => {
      mounted = false;
      subscription?.subscription?.unsubscribe();
    };
  }, [syncFarmerProfile]);

  const user = session?.user || null;
  const isAuthenticated = Boolean(user);

  const signUpFarmer = async ({
    fullName,
    mobileNumber,
    village = '',
    district = '',
    state = '',
    preferredLanguage = '',
    email,
    password,
  }) => {
    const emailRedirectTo =
      typeof window !== 'undefined' ? `${window.location.origin}/auth?mode=login` : undefined;

    const cleanField = (v) => {
      const s = String(v || '').trim();
      return s.length > 0 ? s : null;
    };

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo,
        data: {
          full_name: fullName.trim(),
          mobile_number: mobileNumber.trim(),
          village: cleanField(village),
          district: cleanField(district),
          state: cleanField(state),
          preferred_language: cleanField(preferredLanguage),
          role: 'farmer',
        },
      },
    });

    if (error) {
      return { user: null, session: null, needsEmailConfirmation: false, profileResult: null, error };
    }

    let profileResult = null;
    if (data?.session && data?.user) {
      setSession(data.session);
      setRole('farmer');
      profileResult = await syncFarmerProfile(data.user, {
        fullName,
        mobileNumber,
        village,
        district,
        state,
        preferredLanguage,
      });
    }

    return {
      user: data?.user || null,
      session: data?.session || null,
      needsEmailConfirmation: Boolean(data?.user && !data?.session),
      profileResult,
      error: null,
    };
  };

  const signInFarmer = async ({ email, password }) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      return { user: null, session: null, profileResult: null, error };
    }

    let profileResult = null;
    if (data?.session && data?.user) {
      setSession(data.session);
      setRole('farmer');
      profileResult = await syncFarmerProfile(data.user);
    }

    return { user: data?.user || null, session: data?.session || null, profileResult, error: null };
  };

  const retryProfileSync = async () => {
    if (!user) return { profile: null, error: new Error('No active user session.') };
    return await syncFarmerProfile(user);
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (!error) {
      setSession(null);
      setFarmerDbProfile(null);
      setProfileSyncError(null);
      setCustomUserName('');
    }
    return { error };
  };

  const switchDemoRole = (newRole) => {
    if (DEMO_PROFILES[newRole]) {
      setRole(newRole);
      setIsDemoSignedIn(true);
    }
  };

  const loginDemo = ({ selectedRole = 'farmer', displayName = '' }) => {
    setRole(selectedRole);
    if (displayName.trim()) setCustomUserName(displayName.trim());
    setIsDemoSignedIn(true);
  };

  const logoutDemo = () => {
    setIsDemoSignedIn(false);
    setCustomUserName('');
  };

  const profile = useMemo(() => {
    if (isAuthenticated && role === 'farmer') {
      const meta = user.user_metadata || {};
      const village = farmerDbProfile?.Village || meta.village || '';
      const district = farmerDbProfile?.District || meta.district || '';
      const stateVal = farmerDbProfile?.State || meta.state || '';
      const locationParts = [village, district, stateVal].filter(Boolean);

      return {
        ...DEMO_PROFILES.farmer,
        id: farmerDbProfile?.Id || user.id,
        name: farmerDbProfile?.Farmer_name || meta.full_name || user.email,
        email: user.email,
        mobileNumber: farmerDbProfile?.Phone || meta.mobile_number || '',
        village,
        district,
        state: stateVal,
        preferredLanguage: farmerDbProfile?.Preferred_language || meta.preferred_language || '',
        location: locationParts.length > 0 ? locationParts.join(', ') : 'Location not specified yet',
        hasDbProfile: Boolean(farmerDbProfile),
        subtitle: farmerDbProfile
          ? 'Authenticated Farmer Profile (Supabase DB)'
          : 'Authenticated Farmer Account (Supabase Auth)',
        isDemoAuth: false,
        isAuthenticatedFarmer: true,
      };
    }

    return {
      ...DEMO_PROFILES[role],
      name: customUserName && role === 'farmer' ? customUserName : DEMO_PROFILES[role].name,
      hasDbProfile: false,
      isAuthenticatedFarmer: false,
    };
  }, [isAuthenticated, user, role, customUserName, farmerDbProfile]);

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        farmerDbProfile,
        profileSyncError,
        authLoading,
        isAuthenticated,
        role,
        profile,
        isDemoSignedIn,
        signUpFarmer,
        signInFarmer,
        retryProfileSync,
        signOut,
        switchDemoRole,
        loginDemo,
        logoutDemo,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
