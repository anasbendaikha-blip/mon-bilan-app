# Mon Bilan Prévention

Application web pour la réalisation de bilans de prévention par les professionnels de santé (pharmaciens, médecins, infirmiers, sages-femmes).

## 🎯 Objectif

Permettre la réalisation d'un bilan de prévention complet en **15 minutes maximum** au lieu des 30-45 minutes habituelles, tout en maintenant la qualité et la conformité réglementaire.

## 📋 Fonctionnalités

### Parcours complet
1. **Sélection de la tranche d'âge** (18-25, 45-50, 60-65, 70-75 ans)
2. **Saisie des informations patient**
3. **Choix du mode** : Autoquestionnaire complété ou Questionnaire Flash
4. **Consultation en 3 phases** :
   - Phase 1 (5 min) : Mesures cliniques
   - Phase 2 (7 min) : Priorisation et motivation
   - Phase 3 (3 min) : Co-construction du Plan Personnalisé de Prévention
5. **Génération du PPP** : Document officiel imprimable/PDF

### Fonctionnalités clés
- ⏱️ **Timer 15 minutes** avec alertes visuelles (7 min, 12 min)
- 🚨 **Drapeaux rouges** pour situations urgentes
- 📊 **Calculs automatiques** : IMC, alertes hypertension
- 💬 **Phrases types** d'entretien motivationnel
- 📚 **Ressources contextuelles** selon les priorités
- 📄 **Génération PDF** du Plan Personnalisé de Prévention
- 📱 **QR Code** pour accès aux ressources
- 🔒 **RGPD compliant** : aucune donnée stockée sur serveur

### Questionnaire Flash
- 12-15 questions adaptées à l'âge
- Interface tactile simple (Oui/Non/Ne sait pas)
- Génération automatique des alertes
- Durée : 3 minutes

## 🛠️ Technologies

- **React 18** + **TypeScript**
- **Tailwind CSS** pour le styling
- **Zustand** pour la gestion d'état
- **jsPDF** pour la génération PDF
- **qrcode.react** pour les QR codes
- **Radix UI** pour les composants UI
- **Vite** pour le build

## 🚀 Installation et développement

```bash
# Installation des dépendances
pnpm install

# Lancement en développement
pnpm dev

# Build pour production
pnpm build
```

## 📁 Structure du projet

```
src/
├── app/
│   ├── components/
│   │   ├── consultation/
│   │   │   ├── ConsultationScreen.tsx    # Écran principal de consultation
│   │   │   ├── Timer.tsx                 # Timer 15 minutes
│   │   │   ├── AlertsSidebar.tsx         # Sidebar alertes et ressources
│   │   │   ├── Phase1Measures.tsx        # Phase 1 : Mesures cliniques
│   │   │   ├── Phase2Prioritization.tsx  # Phase 2 : Priorisation
│   │   │   └── Phase3PPP.tsx             # Phase 3 : Génération PPP
│   │   ├── ui/                           # Composants UI réutilisables
│   │   ├── AgeSelection.tsx              # Sélection tranche d'âge
│   │   ├── PatientForm.tsx               # Formulaire patient
│   │   ├── ModeSelection.tsx             # Choix du mode
│   │   ├── FlashQuestionnaire.tsx        # Questionnaire flash
│   │   └── PPPDocument.tsx               # Document PPP final
│   └── App.tsx                           # Composant racine
├── store/
│   └── useAppStore.ts                    # Store Zustand
├── types/
│   └── index.ts                          # Définitions TypeScript
├── data/
│   └── constants.ts                      # Constantes et référentiels
├── utils/
│   └── helpers.ts                        # Fonctions utilitaires
└── styles/
    ├── index.css                         # Styles globaux + print
    └── theme.css                         # Thème Tailwind
```

## 📊 Tranches d'âge et focus

| Tranche | Thématiques prioritaires |
|---------|-------------------------|
| **18-25 ans** | Addictions, santé mentale, santé sexuelle, vaccinations |
| **45-50 ans** | Dépistages cancers, risques cardiovasculaires, activité physique |
| **60-65 ans** | Maladies chroniques, dépistages, prévention chutes, troubles sensoriels |
| **70-75 ans** | Fragilité (ICOPE), polymédication, chutes, isolement, cognition |

## 🎨 Codes couleur

- **18-25 ans** : Vert émeraude (#10B981)
- **45-50 ans** : Bleu (#3B82F6)
- **60-65 ans** : Violet (#8B5CF6)
- **70-75 ans** : Ambre (#F59E0B)

## 📝 Mentions réglementaires

- **Code acte** : RDP
- **Rémunération** : 30€
- **Dispositif** : Mon Bilan Prévention (Ministère de la Santé)
- **Fréquence** : 1 fois par tranche d'âge
- **Conformité** : RGPD (pas de stockage serveur)

## 🔐 Sécurité et confidentialité

- ✅ Aucune donnée patient stockée sur serveur
- ✅ Tout le traitement en local (client-side)
- ✅ Pas de cookies de tracking
- ✅ Données effacées à la fin de la session
- ✅ PDF généré côté client

## 📱 Compatibilité

- **Desktop** : Chrome, Firefox, Safari, Edge (dernières versions)
- **Tablette** : iPad, Android tablets (optimisé pour tablette)
- **Mobile** : Responsive mais optimisé pour tablette

## 🎯 Cas d'usage

### Pharmacie d'officine
1. Patient arrive avec autoquestionnaire complété
2. Pharmacien lance l'application sur tablette
3. Saisie rapide des infos patient (1 min)
4. Mesures cliniques (PA, poids/taille) (4 min)
5. Discussion des priorités (7 min)
6. Co-construction du PPP (3 min)
7. Impression et remise du document
8. **Total : 15 minutes** ✅

### Cabinet médical
1. Patient sans autoquestionnaire
2. Médecin lance le questionnaire flash
3. Patient répond sur tablette (3 min)
4. Consultation classique (12 min)
5. **Total : 15 minutes** ✅

## 📞 Ressources intégrées

- **Tabac Info Service** : 3989
- **Alcool Info Service** : 0 980 980 930
- **Numéro prévention suicide** : 3114
- **SOS Amitié** : 09 72 39 40 50
- **Fil Santé Jeunes** : 0 800 235 236

## 🚨 Drapeaux rouges

L'application détecte automatiquement les situations urgentes :
- PA ≥ 180/110 mmHg
- Douleur thoracique
- Symptômes AVC
- Idées suicidaires
- Perte de poids brutale

## 📄 Licence

Ce projet est développé dans le cadre du dispositif national "Mon Bilan Prévention".

## 🤝 Contribution

Pour toute question ou suggestion d'amélioration, n'hésitez pas à ouvrir une issue.

---

**Version** : 1.0  
**Date** : 1er février 2025
