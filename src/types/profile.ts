// Profile data collected through wizard steps
export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
}

export interface ProfilePhoto {
  file: File | null;
  preview: string;
}

export interface Skill {
  id: string;
  name: string;
  selected: boolean;
}

export interface Experience {
  company: string;
  role: string;
  years: string;
  description: string;
}

export interface ProfileData {
  personalInfo: PersonalInfo;
  photo: ProfilePhoto;
  skills: string[];
  experience: Experience;
}

// Auth types
export interface User {
  id: string;
  email: string;
  name: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

// Wizard types
export interface WizardState {
  currentStep: number;
  completedSteps: number[];
  data: ProfileData;
  isSubmitted: boolean;
}

// Available skills for selection
export const AVAILABLE_SKILLS = [
  'JavaScript',
  'TypeScript',
  'React',
  'Vue',
  'Angular',
  'Node.js',
  'Python',
  'Java',
  'Go',
  'Rust',
  'SQL',
  'MongoDB',
  'AWS',
  'Docker',
  'Kubernetes',
];
