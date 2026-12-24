"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  trackOnboardingStepComplete,
  trackOnboardingStepView,
  trackResultPageReach,
} from "@/lib/analytics/events";
import { TOTAL_STEPS } from "@/lib/onboarding/constants";
import {
  INITIAL_ONBOARDING_DATA,
  type Gender,
  type OnboardingData,
} from "@/lib/onboarding/types";
import type { ScheduleEvent } from "@/lib/schedule/types";
import { createClient } from "@/lib/supabase/client";

type Profile = { id: string; birth_date: string; gender: Gender };

type OnboardingContextValue = {
  step: number;
  data: OnboardingData;
  setStep: (step: number) => void;
  updateData: (patch: Partial<OnboardingData>) => void;
  addEvent: (event: ScheduleEvent) => void;
  updateEvent: (id: string, patch: Partial<ScheduleEvent>, onlyIfPending?: boolean) => void;
  removeEvent: (id: string) => void;
  reset: () => void;
  nextStep: () => void;
  prevStep: () => void;
  canGoNext: boolean;
  canGoBack: boolean;
  profileLocked: boolean;
  profileLoading: boolean;
  profileError: string | null;
  saveError: string | null;
  savingProfile: boolean;
  willSaveProfile: boolean;
  reloadProfile: () => void;
  editProfile: () => void;
};

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

function canProceed(step: number, data: OnboardingData): boolean {
  switch (step) {
    case 1:
      return Boolean(data.birthdate);
    case 2:
      // 일정이 없어도 진행 가능, 분류 중이면 잠시 대기
      return data.events.every((e) => e.category !== null);
    case 3:
      if (!data.gender) return false;
      if (data.gender === "female") return data.bodyState !== null;
      return true;
    case 4:
      return data.condition !== null;
    default:
      return true;
  }
}

function isGender(value: unknown): value is Gender {
  return value === "male" || value === "female" || value === "other";
}

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<OnboardingData>(INITIAL_ONBOARDING_DATA);
  const [supabase] = useState(() => createClient());
  const [userId, setUserId] = useState<string | null>(null);
  const [profileId, setProfileId] = useState<string | null>(null);
  const [savedProfile, setSavedProfile] = useState<Profile | null>(null);
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);
  const [loadVersion, setLoadVersion] = useState(0);
  const saveInFlight = useRef(false);
  const profileLocked = savedProfile !== null && !editingProfile;

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setProfileLoading(true);
      setProfileError(null);
      setSaveError(null);
      setUserId(null);
      setProfileId(null);
      setSavedProfile(null);
      setEditingProfile(false);
      setData(INITIAL_ONBOARDING_DATA);
      setStep(1);

      try {
        const { data: authData, error: authError } = await supabase.auth.getUser();
        if (cancelled) return;
        if (authError && authError.name !== "AuthSessionMissingError") {
          throw authError;
        }
        if (!authData.user) return; // Guest experience remains unchanged.
        const id = authData.user.id;
        setUserId(id);
        const { data: row, error } = await supabase
          .from("profiles")
          .select("id,birth_date,gender")
          .eq("user_id", id)
          .maybeSingle();
        if (cancelled) return;
        if (error) throw error;
        if (row) {
          setProfileId(row.id);
          if (typeof row.birth_date === "string" && row.birth_date && isGender(row.gender)) {
            const profile: Profile = { id: row.id, birth_date: row.birth_date, gender: row.gender };
            setSavedProfile(profile);
            setData({ ...INITIAL_ONBOARDING_DATA, birthdate: profile.birth_date, gender: profile.gender });
            setStep(2);
          }
        }
      } catch {
        if (!cancelled) setProfileError("저장된 기본 정보를 불러오지 못했어요. 다시 시도해 주세요.");
      } finally {
        if (!cancelled) setProfileLoading(false);
      }
    }
    void load();
    return () => { cancelled = true; };
  }, [supabase, loadVersion]);

  const reloadProfile = useCallback(() => setLoadVersion((v) => v + 1), []);

  const updateData = useCallback((patch: Partial<OnboardingData>) => {
    setSaveError(null);
    setData((prev) => ({ ...prev, ...patch }));
  }, []);

  const addEvent = useCallback((event: ScheduleEvent) => {
    setData((prev) => ({
      ...prev,
      events: [...prev.events, event].sort((a, b) => (a.time || "99").localeCompare(b.time || "99")),
    }));
  }, []);

  const updateEvent = useCallback((id: string, patch: Partial<ScheduleEvent>, onlyIfPending = false) => {
    setData((prev) => ({
      ...prev,
      events: prev.events.map((e) =>
        e.id === id && (!onlyIfPending || e.category === null) ? { ...e, ...patch } : e,
      ),
    }));
  }, []);

  const removeEvent = useCallback((id: string) => {
    setData((prev) => ({ ...prev, events: prev.events.filter((e) => e.id !== id) }));
  }, []);

  const reset = useCallback(() => {
    setSaveError(null);
    setEditingProfile(false);
    setStep(savedProfile ? 2 : 1);
    setData(savedProfile
      ? { ...INITIAL_ONBOARDING_DATA, birthdate: savedProfile.birth_date, gender: savedProfile.gender }
      : INITIAL_ONBOARDING_DATA);
  }, [savedProfile]);

  const editProfile = useCallback(() => {
    setEditingProfile(true);
    setSaveError(null);
    setStep(1);
  }, []);

  const nextStep = useCallback(async () => {
    if (!canProceed(step, data) || profileLoading || profileError || saveInFlight.current) return;

    // The user submits the profile explicitly by continuing from the gender step.
    // Never store daily schedule, body state, or condition in profiles.
    if (step === 3 && userId && !profileLocked && data.gender) {
      saveInFlight.current = true;
      setSavingProfile(true);
      setSaveError(null);
      const changes = { birth_date: data.birthdate, gender: data.gender };
      try {
        // RLS also checks ownership; scope the update to this user's exact row.
        const query = profileId
          ? supabase.from("profiles").update(changes).eq("id", profileId).eq("user_id", userId)
          : supabase.from("profiles").insert({
              ...changes,
              user_id: userId,
              birth_time_unknown: true,
            });
        const { data: row, error } = await query.select("id,birth_date,gender").single();
        if (error || !row || !isGender(row.gender)) throw error ?? new Error("Profile save failed");
        setProfileId(row.id);
        setSavedProfile({ id: row.id, birth_date: row.birth_date, gender: row.gender });
        setEditingProfile(false);
      } catch {
        setSaveError("기본 정보를 저장하지 못했어요. 다시 시도해 주세요.");
        return;
      } finally {
        saveInFlight.current = false;
        setSavingProfile(false);
      }
    }

    trackOnboardingStepComplete(step);
    const next = step === 2 && profileLocked && data.gender !== "female"
      ? 4
      : Math.min(step + 1, TOTAL_STEPS);
    if (next === TOTAL_STEPS) trackResultPageReach();
    setStep(next);
  }, [data, step, profileLoading, profileError, profileLocked, userId, profileId, supabase]);

  useEffect(() => {
    if (!profileLoading && !profileError) trackOnboardingStepView(step);
  }, [step, profileLoading, profileError]);

  const prevStep = useCallback(() => {
    if (savingProfile) return;
    setSaveError(null);
    setStep((s) => {
      if (profileLocked && s === 2) return 2;
      if (profileLocked && s === 4 && data.gender !== "female") return 2;
      return Math.max(s - 1, 1);
    });
  }, [savingProfile, profileLocked, data.gender]);

  const canGoNext = !profileLoading && !profileError && !savingProfile && canProceed(step, data);
  const canGoBack = !savingProfile && step > (profileLocked ? 2 : 1);

  return (
    <OnboardingContext.Provider value={{
      step, data, setStep, updateData, addEvent, updateEvent, removeEvent, reset, nextStep, prevStep,
      canGoNext, canGoBack, profileLocked, profileLoading, profileError,
      saveError, savingProfile, willSaveProfile: Boolean(userId && !profileLocked),
      reloadProfile, editProfile,
    }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) {
    throw new Error("useOnboarding must be used within OnboardingProvider");
  }
  return ctx;
}
