import { create } from "zustand";

interface ResumeData {
  title?: string;
  personalInfo?: {
    fullName?: string;
    email?: string;
    phone?: string;
    location?: string;
    linkedin?: string;
    website?: string;
    summary?: string;
  };
  experience?: Array<{
    id?: string;
    company?: string;
    position?: string;
    startDate?: string;
    endDate?: string;
    current?: boolean;
    description?: string;
    bullets?: string[];
  }>;
  education?: Array<{
    id?: string;
    institution?: string;
    degree?: string;
    field?: string;
    startDate?: string;
    endDate?: string;
    gpa?: string;
  }>;
  skills?: string[];
  certifications?: string[];
  projects?: Array<{
    id?: string;
    name?: string;
    description?: string;
    url?: string;
    technologies?: string[];
  }>;
  languages?: Array<{
    name?: string;
    proficiency?: string;
  }>;
  [key: string]: unknown;
}

interface ResumeState {
  resume: ResumeData;
  currentStep: number;
  isSaving: boolean;
  lastSaved: Date | null;
  selectedTemplate: string;
  setResume: (data: ResumeData) => void;
  updateResume: (data: Partial<ResumeData>) => void;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setIsSaving: (saving: boolean) => void;
  setLastSaved: (date: Date) => void;
  setTemplate: (templateId: string) => void;
  resetResume: () => void;
}

const defaultResume: ResumeData = {
  title: "",
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    website: "",
    summary: "",
  },
  experience: [],
  education: [],
  skills: [],
  certifications: [],
  projects: [],
  languages: [],
};

export const useResumeStore = create<ResumeState>((set) => ({
  resume: defaultResume,
  currentStep: 0,
  isSaving: false,
  lastSaved: null,
  selectedTemplate: "modern",
  setResume: (data) => set({ resume: data }),
  updateResume: (data) =>
    set((state) => ({ resume: { ...state.resume, ...data } })),
  setStep: (step) => set({ currentStep: step }),
  nextStep: () => set((state) => ({ currentStep: Math.min(5, state.currentStep + 1) })),
  prevStep: () => set((state) => ({ currentStep: Math.max(0, state.currentStep - 1) })),
  setIsSaving: (saving) => set({ isSaving: saving }),
  setLastSaved: (date) => set({ lastSaved: date }),
  setTemplate: (templateId) => set({ selectedTemplate: templateId }),
  resetResume: () => set({ resume: { ...defaultResume }, currentStep: 0 }),
}));

interface AppState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));
