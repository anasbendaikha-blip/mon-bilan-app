import { create } from 'zustand';
import { AppState, Patient, Mesures, Alerte, PPP } from '@/types';

interface AppStore extends AppState {
  setCurrentStep: (step: AppState['currentStep']) => void;
  setAgeBracket: (bracket: AppState['ageBracket']) => void;
  setPatient: (patient: Partial<Patient>) => void;
  setMesures: (mesures: Partial<Mesures>) => void;
  addAlerte: (alerte: Alerte) => void;
  removeAlerte: (id: string) => void;
  toggleAlertePriorite: (id: string, priorite: 1 | 2) => void;
  setMotivation: (motivation: number) => void;
  setFreins: (freins: string) => void;
  setPPP: (ppp: Partial<PPP>) => void;
  setConsultationPhase: (phase: 1 | 2 | 3) => void;
  startTimer: () => void;
  tickTimer: () => void;
  setQuestionAnswer: (questionId: string, answer: 'oui' | 'non' | 'ne-sait-pas') => void;
  calculateIMC: () => void;
  reset: () => void;
}

const initialPatient: Patient = {
  nom: '',
  prenom: '',
  dateNaissance: null,
  sexe: 'H',
};

const initialMesures: Mesures = {
  testsRealises: [],
};

export const useAppStore = create<AppStore>((set, get) => ({
  currentStep: 'age',
  ageBracket: null,
  patient: initialPatient,
  mesures: initialMesures,
  alertes: [],
  consultationPhase: 1,
  timerStarted: false,
  timerSeconds: 0,
  questionsAnswers: {},

  setCurrentStep: (step) => set({ currentStep: step }),
  
  setAgeBracket: (bracket) => set({ ageBracket: bracket }),
  
  setPatient: (patient) => set((state) => ({
    patient: { ...state.patient, ...patient },
  })),
  
  setMesures: (mesures) => set((state) => {
    const newMesures = { ...state.mesures, ...mesures };
    return { mesures: newMesures };
  }),
  
  addAlerte: (alerte) => set((state) => ({
    alertes: [...state.alertes, alerte],
  })),
  
  removeAlerte: (id) => set((state) => ({
    alertes: state.alertes.filter((a) => a.id !== id),
  })),
  
  toggleAlertePriorite: (id, priorite) => set((state) => ({
    alertes: state.alertes.map((a) => {
      if (a.id === id) {
        return { ...a, priorite: a.priorite === priorite ? undefined : priorite };
      }
      // Remove same priorite from others
      if (a.priorite === priorite) {
        return { ...a, priorite: undefined };
      }
      return a;
    }),
  })),
  
  setMotivation: (motivation) => set({ motivation }),
  
  setFreins: (freins) => set({ freins }),
  
  setPPP: (ppp) => set((state) => ({
    ppp: state.ppp ? { ...state.ppp, ...ppp } : {
      objectif1: '',
      actions: [],
      transmission: { mssante: false, dmp: false, patient: true },
      dateCreation: new Date(),
      signatures: { patient: false, professionnel: false },
      ...ppp,
    } as PPP,
  })),
  
  setConsultationPhase: (phase) => set({ consultationPhase: phase }),
  
  startTimer: () => set({ timerStarted: true }),
  
  tickTimer: () => set((state) => ({
    timerSeconds: state.timerStarted ? state.timerSeconds + 1 : state.timerSeconds,
  })),
  
  setQuestionAnswer: (questionId, answer) => set((state) => ({
    questionsAnswers: { ...state.questionsAnswers, [questionId]: answer },
  })),
  
  calculateIMC: () => set((state) => {
    const { poids, taille } = state.mesures;
    if (poids && taille && taille > 0) {
      const imc = parseFloat((poids / (taille * taille)).toFixed(1));
      return {
        mesures: { ...state.mesures, imc },
      };
    }
    return state;
  }),
  
  reset: () => set({
    currentStep: 'age',
    ageBracket: null,
    patient: initialPatient,
    mesures: initialMesures,
    alertes: [],
    motivation: undefined,
    freins: undefined,
    ppp: undefined,
    consultationPhase: 1,
    timerStarted: false,
    timerSeconds: 0,
    questionsAnswers: {},
  }),
}));
