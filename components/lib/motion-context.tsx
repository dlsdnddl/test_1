'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'motion-preference';

type MotionContextValue = {
  motionEnabled: boolean;
  systemPrefersReduced: boolean;
  toggleMotion: () => void;
};

const MotionContext = createContext<MotionContextValue | null>(null);

export const MotionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [systemPrefersReduced, setSystemPrefersReduced] = useState(false);
  const [userPrefersMotion, setUserPrefersMotion] = useState<boolean | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'enable' || stored === 'disable') {
      setUserPrefersMotion(stored === 'enable');
    }
  }, []);

  const motionEnabled = useMemo(() => {
    if (userPrefersMotion !== null) {
      return userPrefersMotion;
    }
    return !systemPrefersReduced;
  }, [systemPrefersReduced, userPrefersMotion]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setSystemPrefersReduced(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.classList.toggle('motion-disabled', !motionEnabled);
    document.documentElement.classList.toggle('motion-disabled', !motionEnabled);
    return () => {
      document.body.classList.remove('motion-disabled');
      document.documentElement.classList.remove('motion-disabled');
    };
  }, [motionEnabled]);

  const value = useMemo<MotionContextValue>(
    () => ({
      motionEnabled,
      systemPrefersReduced,
      toggleMotion: () => {
        setUserPrefersMotion((prev) => {
          const defaultMotion = !systemPrefersReduced;
          const nextValue = prev === null ? !defaultMotion : !prev;
          if (typeof window !== 'undefined') {
            if (nextValue === defaultMotion) {
              window.localStorage.removeItem(STORAGE_KEY);
            } else {
              window.localStorage.setItem(STORAGE_KEY, nextValue ? 'enable' : 'disable');
            }
          }
          return nextValue === defaultMotion ? null : nextValue;
        });
      }
    }),
    [motionEnabled, systemPrefersReduced]
  );

  return (
    <MotionContext.Provider value={value}>{children}</MotionContext.Provider>
  );
};

export const useMotion = (): MotionContextValue => {
  const context = useContext(MotionContext);
  if (!context) {
    throw new Error('useMotion must be used within a MotionProvider');
  }
  return context;
};
