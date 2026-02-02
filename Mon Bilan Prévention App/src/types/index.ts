export type AgeBracket = '18-25' | '45-50' | '60-65' | '70-75';
export type Sex = 'H' | 'F' | 'A';
export type AlertSource = 'questionnaire' | 'mesure' | 'manuel';

export interface Patient {
  nom: string;
  prenom: string;
  dateNaissance: Date | null;
  sexe: Sex;
  adresse?: string;
  telephone?: string;
  email?: string;
  medecinTraitant?: {
    nom: string;
    telephone?: string;
    email?: string;
  };
  numeroSecu?: string;
}

export interface Mesures {
  paSystolique?: number;
  paDiastolique?: number;
  poids?: number;
  taille?: number;
  imc?: number;
  testsRealises: string[];
  fagerstrom?: number;
  test3Mots?: boolean;
  test5Levers?: boolean;
  voixChuchotee?: boolean;
  grilleAmsler?: boolean;
}

export interface Alerte {
  id: string;
  type: string;
  label: string;
  source: AlertSource;
  priorite?: 1 | 2;
  isRedFlag?: boolean;
}

export interface Action {
  action: string;
  quand?: string;
  comment?: string;
}

export interface PPP {
  objectif1: string;
  objectif2?: string;
  actions: Action[];
  freins?: string;
  suivi?: string;
  transmission: {
    mssante: boolean;
    dmp: boolean;
    patient: boolean;
  };
  dateCreation: Date;
  signatures: {
    patient: boolean;
    professionnel: boolean;
  };
}

export interface Question {
  id: string;
  question: string;
  icon: string;
  category: string;
  ageMin: number | null;
  alertType: string;
}

export interface AppState {
  currentStep: 'age' | 'patient' | 'mode' | 'questionnaire' | 'consultation' | 'ppp';
  ageBracket: AgeBracket | null;
  patient: Patient;
  mesures: Mesures;
  alertes: Alerte[];
  motivation?: number;
  freins?: string;
  ppp?: PPP;
  consultationPhase: 1 | 2 | 3;
  timerStarted: boolean;
  timerSeconds: number;
  questionsAnswers: Record<string, 'oui' | 'non' | 'ne-sait-pas' | null>;
}
