import { createContext, useContext, useState, useEffect, useRef, useCallback, ReactNode } from 'react';
import { WizardState, ProfileData, PersonalInfo, Experience } from '../types/profile';
import { useAuth } from './useAuth';

interface WizardContextType {
  state: WizardState;
  goToStep: (step: number) => boolean;
  completeStep: (step: number) => void;
  updatePersonalInfo: (info: PersonalInfo) => void;
  updatePhoto: (file: File | null, preview: string) => void;
  updateSkills: (skills: string[]) => void;
  updateExperience: (exp: Experience) => void;
  submitProfile: () => void;
  resetWizard: () => void;
  canAccessStep: (step: number) => boolean;
  isStepCompleted: (step: number) => boolean;
}

const WizardContext = createContext<WizardContextType | null>(null);

const WIZARD_STORAGE_KEY = 'myapp_wizard';

const initialProfileData: ProfileData = {
  personalInfo: { name: '', email: '', phone: '' },
  photo: { file: null, preview: '' },
  skills: [],
  experience: { company: '', role: '', years: '', description: '' },
};

const initialState: WizardState = {
  currentStep: 1,
  completedSteps: [],
  data: initialProfileData,
  isSubmitted: false,
};

export function WizardProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [state, setState] = useState<WizardState>(initialState);
  
  // Use a ref to always have access to the latest state (avoids stale closure issues)
  const stateRef = useRef(state);
  stateRef.current = state;

  // Load wizard state from localStorage (per user)
  useEffect(() => {
    if (user) {
      const stored = localStorage.getItem(`${WIZARD_STORAGE_KEY}_${user.id}`);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          // Don't restore file object, only preview URL
          const loadedState = {
            ...parsed,
            data: {
              ...parsed.data,
              photo: {
                file: null,
                preview: parsed.data.photo?.preview || '',
              },
            },
          };
          setState(loadedState);
          stateRef.current = loadedState;
        } catch {
          setState(initialState);
          stateRef.current = initialState;
        }
      } else {
        setState(initialState);
        stateRef.current = initialState;
      }
    }
  }, [user]);

  // Save wizard state to localStorage using the ref for latest state
  const saveState = useCallback((newState: WizardState) => {
    if (user) {
      localStorage.setItem(
        `${WIZARD_STORAGE_KEY}_${user.id}`,
        JSON.stringify(newState)
      );
    }
  }, [user]);

  const canAccessStep = useCallback((step: number): boolean => {
    if (step === 1) return true;
    // Can access if previous step is completed
    return stateRef.current.completedSteps.includes(step - 1);
  }, []);

  const isStepCompleted = useCallback((step: number): boolean => {
    return stateRef.current.completedSteps.includes(step);
  }, []);

  const goToStep = useCallback((step: number): boolean => {
    if (!canAccessStep(step)) return false;
    const currentState = stateRef.current;
    const newState = { ...currentState, currentStep: step };
    setState(newState);
    stateRef.current = newState;
    saveState(newState);
    return true;
  }, [canAccessStep, saveState]);

  const completeStep = useCallback((step: number) => {
    const currentState = stateRef.current;
    if (!currentState.completedSteps.includes(step)) {
      const newState = {
        ...currentState,
        completedSteps: [...currentState.completedSteps, step],
        currentStep: step < 5 ? step + 1 : step,
      };
      setState(newState);
      stateRef.current = newState;
      saveState(newState);
    }
  }, [saveState]);

  const updatePersonalInfo = useCallback((info: PersonalInfo) => {
    const currentState = stateRef.current;
    const newState = {
      ...currentState,
      data: { ...currentState.data, personalInfo: info },
    };
    setState(newState);
    stateRef.current = newState;
    saveState(newState);
  }, [saveState]);

  const updatePhoto = useCallback((file: File | null, preview: string) => {
    const currentState = stateRef.current;
    const newState = {
      ...currentState,
      data: { ...currentState.data, photo: { file, preview } },
    };
    setState(newState);
    stateRef.current = newState;
    saveState(newState);
  }, [saveState]);

  const updateSkills = useCallback((skills: string[]) => {
    const currentState = stateRef.current;
    const newState = {
      ...currentState,
      data: { ...currentState.data, skills },
    };
    setState(newState);
    stateRef.current = newState;
    saveState(newState);
  }, [saveState]);

  const updateExperience = useCallback((exp: Experience) => {
    const currentState = stateRef.current;
    const newState = {
      ...currentState,
      data: { ...currentState.data, experience: exp },
    };
    setState(newState);
    stateRef.current = newState;
    saveState(newState);
  }, [saveState]);

  const submitProfile = useCallback(() => {
    const currentState = stateRef.current;
    const newState = {
      ...currentState,
      isSubmitted: true,
    };
    setState(newState);
    stateRef.current = newState;
    saveState(newState);
  }, [saveState]);

  const resetWizard = useCallback(() => {
    setState(initialState);
    stateRef.current = initialState;
    if (user) {
      localStorage.removeItem(`${WIZARD_STORAGE_KEY}_${user.id}`);
    }
  }, [user]);

  return (
    <WizardContext.Provider
      value={{
        state,
        goToStep,
        completeStep,
        updatePersonalInfo,
        updatePhoto,
        updateSkills,
        updateExperience,
        submitProfile,
        resetWizard,
        canAccessStep,
        isStepCompleted,
      }}
    >
      {children}
    </WizardContext.Provider>
  );
}

export function useWizard() {
  const context = useContext(WizardContext);
  if (!context) {
    throw new Error('useWizard must be used within a WizardProvider');
  }
  return context;
}
