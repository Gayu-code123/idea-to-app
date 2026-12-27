import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { EXAMPLE_PROFILE, makeBlankProfile, type CareerProfile } from "./career-model";

const STORAGE_KEY = "career-gps.profile.v1";

interface CareerContextValue {
  profile: CareerProfile;
  saveProfile: (next: CareerProfile) => void;
  toggleStep: (id: string) => void;
  clearExample: () => void;
  restoreExample: () => void;
}

const CareerContext = createContext<CareerContextValue | null>(null);

function saveOnDevice(profile: CareerProfile) {
  void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(profile)).catch(() => undefined);
}

export function CareerProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState(EXAMPLE_PROFILE);

  useEffect(() => {
    let active = true;
    void AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!active || !raw) return;
        const saved = JSON.parse(raw) as Partial<CareerProfile>;
        if (!saved.skillScores || typeof saved.skillScores !== "object") return;
        const next: CareerProfile = {
          ...EXAMPLE_PROFILE,
          ...saved,
          skillScores: { ...EXAMPLE_PROFILE.skillScores, ...saved.skillScores },
          completedSteps: Array.isArray(saved.completedSteps) ? saved.completedSteps.filter((id) => typeof id === "string") : [],
        };
        setProfile(next);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  const saveProfile = useCallback((next: CareerProfile) => {
    setProfile(next);
    saveOnDevice(next);
  }, []);

  const toggleStep = useCallback((id: string) => {
    setProfile((current) => {
      const completedSteps = current.completedSteps.includes(id)
        ? current.completedSteps.filter((step) => step !== id)
        : [...current.completedSteps, id];
      const next = { ...current, completedSteps, isExample: false };
      saveOnDevice(next);
      return next;
    });
  }, []);

  const clearExample = useCallback(() => {
    const next = makeBlankProfile();
    setProfile(next);
    saveOnDevice(next);
  }, []);

  const restoreExample = useCallback(() => {
    setProfile(EXAMPLE_PROFILE);
    saveOnDevice(EXAMPLE_PROFILE);
  }, []);

  const value = useMemo(
    () => ({ profile, saveProfile, toggleStep, clearExample, restoreExample }),
    [profile, saveProfile, toggleStep, clearExample, restoreExample],
  );

  return <CareerContext.Provider value={value}>{children}</CareerContext.Provider>;
}

export function useCareer() {
  const value = useContext(CareerContext);
  if (!value) throw new Error("CareerProvider is missing from the app root.");
  return value;
}