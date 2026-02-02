import { AgeBracket, Question } from '@/types';

export const AGE_BRACKETS: Record<AgeBracket, {
  label: string;
  color: string;
  focusPrioritaires: string[];
  testsObligatoires: string[];
  testsConditionnels: Record<string, string>;
}> = {
  '18-25': {
    label: '18-25 ans',
    color: '#10B981',
    focusPrioritaires: ['Addictions', 'Santé mentale', 'Santé sexuelle', 'Vaccinations'],
    testsObligatoires: ['pa', 'poids_taille'],
    testsConditionnels: {
      fagerstrom: 'Si fumeur',
    },
  },
  '45-50': {
    label: '45-50 ans',
    color: '#3B82F6',
    focusPrioritaires: ['Dépistages cancers', 'Risques cardiovasculaires', 'Activité physique'],
    testsObligatoires: ['pa', 'poids_taille'],
    testsConditionnels: {
      fagerstrom: 'Si fumeur',
    },
  },
  '60-65': {
    label: '60-65 ans',
    color: '#8B5CF6',
    focusPrioritaires: ['Maladies chroniques', 'Dépistages', 'Prévention chutes', 'Troubles sensoriels'],
    testsObligatoires: ['pa', 'poids_taille'],
    testsConditionnels: {
      fagerstrom: 'Si fumeur',
      test5Levers: 'Si chute/mobilité',
      voixChuchotee: 'Si pb audition',
      grilleAmsler: 'Si pb vue',
    },
  },
  '70-75': {
    label: '70-75 ans',
    color: '#F59E0B',
    focusPrioritaires: ['Fragilité (ICOPE)', 'Polymédication', 'Chutes', 'Isolement', 'Cognition'],
    testsObligatoires: ['pa', 'poids_taille', 'test3Mots'],
    testsConditionnels: {
      fagerstrom: 'Si fumeur',
      test5Levers: 'Si chute/mobilité',
      voixChuchotee: 'Si pb audition',
      grilleAmsler: 'Si pb vue',
    },
  },
};

export const QUESTIONS_FLASH: Question[] = [
  {
    id: 'fumeur',
    question: 'Fumez-vous actuellement ?',
    icon: '🚬',
    category: 'Tabac',
    ageMin: null,
    alertType: 'tabac',
  },
  {
    id: 'alcool',
    question: 'Buvez-vous de l\'alcool tous les jours ?',
    icon: '🍷',
    category: 'Alcool',
    ageMin: null,
    alertType: 'alcool',
  },
  {
    id: 'activite',
    question: 'Faites-vous moins de 30 min d\'activité/jour ?',
    icon: '🏃',
    category: 'Activité',
    ageMin: null,
    alertType: 'sedentarite',
  },
  {
    id: 'alimentation',
    question: 'Mangez-vous des fruits/légumes tous les jours ?',
    icon: '🥗',
    category: 'Alimentation',
    ageMin: null,
    alertType: 'alimentation',
  },
  {
    id: 'sommeil',
    question: 'Avez-vous des problèmes de sommeil ?',
    icon: '😴',
    category: 'Sommeil',
    ageMin: null,
    alertType: 'sommeil',
  },
  {
    id: 'mental',
    question: 'Vous sentez-vous souvent triste ou anxieux ?',
    icon: '😔',
    category: 'Santé mentale',
    ageMin: null,
    alertType: 'sante_mentale',
  },
  {
    id: 'douleurs',
    question: 'Avez-vous des douleurs chroniques non traitées ?',
    icon: '🩹',
    category: 'Santé',
    ageMin: null,
    alertType: 'douleurs',
  },
  {
    id: 'medicaments',
    question: 'Prenez-vous plus de 5 médicaments/jour ?',
    icon: '💊',
    category: 'Médicaments',
    ageMin: null,
    alertType: 'polymedication',
  },
  {
    id: 'chute',
    question: 'Êtes-vous tombé(e) dans les 12 derniers mois ?',
    icon: '⚠️',
    category: 'Chutes',
    ageMin: 60,
    alertType: 'chutes',
  },
  {
    id: 'memoire',
    question: 'Votre entourage s\'inquiète-t-il de votre mémoire ?',
    icon: '🧠',
    category: 'Cognition',
    ageMin: 65,
    alertType: 'cognition',
  },
  {
    id: 'vue',
    question: 'Avez-vous des problèmes de vue non corrigés ?',
    icon: '👁️',
    category: 'Vision',
    ageMin: 55,
    alertType: 'vision',
  },
  {
    id: 'audition',
    question: 'Avez-vous des difficultés à entendre ?',
    icon: '👂',
    category: 'Audition',
    ageMin: 55,
    alertType: 'audition',
  },
  {
    id: 'mobilite',
    question: 'Avez-vous des difficultés à marcher/équilibre ?',
    icon: '🚶',
    category: 'Mobilité',
    ageMin: 60,
    alertType: 'mobilite',
  },
  {
    id: 'isolement',
    question: 'Vous sentez-vous souvent seul(e) ou isolé(e) ?',
    icon: '🤝',
    category: 'Social',
    ageMin: null,
    alertType: 'isolement',
  },
  {
    id: 'atcd',
    question: 'Y a-t-il des maladies graves dans votre famille ?',
    icon: '👨‍👩‍👧‍👦',
    category: 'ATCD',
    ageMin: null,
    alertType: 'antecedents',
  },
];

export const RESSOURCES: Record<string, {
  numeros: { nom: string; tel: string; description: string }[];
  sites: string[];
  apps: string[];
  professionnels: string[];
}> = {
  tabac: {
    numeros: [{ nom: 'Tabac Info Service', tel: '3989', description: 'Gratuit' }],
    sites: ['tabac-info-service.fr'],
    apps: ['Tabac Info Service', 'Kwit'],
    professionnels: ['Tabacologue', 'Médecin traitant'],
  },
  alcool: {
    numeros: [{ nom: 'Alcool Info Service', tel: '0 980 980 930', description: 'Gratuit' }],
    sites: ['alcool-info-service.fr'],
    apps: ['Oz Ensemble'],
    professionnels: ['Addictologue', 'Médecin traitant'],
  },
  sante_mentale: {
    numeros: [
      { nom: 'Numéro prévention suicide', tel: '3114', description: 'Gratuit 24/7' },
      { nom: 'SOS Amitié', tel: '09 72 39 40 50', description: 'Gratuit' },
    ],
    sites: ['psycom.org', 'filsantejeunes.com'],
    apps: ['Mon Sherpa'],
    professionnels: ['Psychologue', 'Psychiatre'],
  },
  sedentarite: {
    numeros: [],
    sites: ['mangerbouger.fr'],
    apps: ['Bouge Près de Chez Toi'],
    professionnels: ['Éducateur sportif', 'Kinésithérapeute'],
  },
  alimentation: {
    numeros: [],
    sites: ['mangerbouger.fr', 'anses.fr'],
    apps: ['Yuka', 'MyFitnessPal'],
    professionnels: ['Diététicien(ne)', 'Nutritionniste'],
  },
};

export const PHRASES_TYPES: Record<string, string[]> = {
  ouverture: [
    'Ce bilan va nous permettre de faire le point ensemble sur votre santé.',
    'L\'objectif est d\'identifier des actions simples pour améliorer votre bien-être.',
  ],
  motivation: [
    'Sur une échelle de 0 à 10, à quel point êtes-vous motivé(e) pour changer cela ?',
    'Qu\'est-ce qui pourrait vous aider à passer à l\'action ?',
    'Quels sont les freins que vous identifiez ?',
  ],
  valorisation: [
    'C\'est une excellente prise de conscience.',
    'Vous avez déjà fait un grand pas en venant aujourd\'hui.',
  ],
  cloture: [
    'Je vous remets ce document avec vos objectifs et des ressources.',
    'N\'hésitez pas à revenir me voir pour faire le point.',
  ],
};

export const RED_FLAGS = [
  { condition: 'PA ≥ 180/110', action: 'Orienter vers les urgences' },
  { condition: 'Douleur thoracique', action: 'SAMU 15' },
  { condition: 'Symptômes AVC', action: 'SAMU 15' },
  { condition: 'Idées suicidaires', action: 'Urgence psychiatrique / 3114' },
  { condition: 'Perte de poids brutale', action: 'Médecin traitant urgent' },
];
