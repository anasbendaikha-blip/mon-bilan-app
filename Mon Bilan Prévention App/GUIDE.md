# Guide d'utilisation - Mon Bilan Prévention

## 🚀 Démarrage rapide

### Installation
```bash
pnpm install
pnpm dev
```

L'application sera accessible sur `http://localhost:3000`

## 📖 Guide pas à pas

### 1. Écran d'accueil - Sélection de la tranche d'âge

**Objectif** : Choisir la tranche d'âge du patient

**Actions** :
- Cliquez sur l'un des 4 boutons colorés :
  - 🟢 **18-25 ans** (Vert) - Focus : Addictions, santé mentale, santé sexuelle
  - 🔵 **45-50 ans** (Bleu) - Focus : Dépistages cancers, risques cardiovasculaires
  - 🟣 **60-65 ans** (Violet) - Focus : Maladies chroniques, prévention chutes
  - 🟠 **70-75 ans** (Ambre) - Focus : Fragilité ICOPE, polymédication

**Temps estimé** : 5 secondes

---

### 2. Informations patient

**Objectif** : Saisir les informations du patient

**Champs obligatoires** (marqués *) :
- Nom
- Prénom
- Date de naissance
- Sexe (H/F/Autre)

**Champs optionnels** (cliquer sur "+ Ajouter les informations optionnelles") :
- Adresse
- Téléphone
- Email
- Médecin traitant (nom, téléphone, email)

**Validation** : L'âge est calculé automatiquement et vérifié par rapport à la tranche sélectionnée

**Temps estimé** : 1 minute

---

### 3. Choix du mode

**Objectif** : Déterminer si le patient a déjà rempli l'autoquestionnaire

**2 options** :

#### Option A : "Oui, c'est complété" ✅
- Le patient a rempli le questionnaire en amont
- Vous passez directement à la consultation
- **Recommandé** pour gain de temps optimal

#### Option B : "Non → Questionnaire Flash" 📋
- Le patient n'a pas rempli le questionnaire
- Il répond à 12-15 questions sur tablette (3 min)
- Les alertes sont générées automatiquement

**Temps estimé** : 5 secondes (+ 3 min si questionnaire)

---

### 4. Questionnaire Flash (si option B)

**Objectif** : Le patient répond aux questions de dépistage

**Format** :
- 12-15 questions selon l'âge
- 3 boutons par question :
  - ✅ **Oui** (vert)
  - ❌ **Non** (rouge)
  - ❓ **Ne sait pas** (gris)

**Questions adaptées à l'âge** :
- Questions générales (tous âges) : Tabac, alcool, activité, alimentation, sommeil...
- Questions 55+ : Vue, audition
- Questions 60+ : Chutes, mobilité
- Questions 65+ : Mémoire, cognition

**Progression** : Barre de progression en haut

**Temps estimé** : 3 minutes

---

### 5. Consultation - Vue générale

**Interface** :
- **Header coloré** : Nom du patient, âge, tranche
- **Timer** : Compte à rebours 15 minutes avec alertes visuelles
- **3 onglets** : Phase 1, 2, 3
- **Sidebar droite** : 
  - Focus prioritaire de la tranche d'âge
  - Alertes détectées
  - Drapeaux rouges
  - Phrases types
  - Ressources

---

### 6. Phase 1 : Mesures cliniques (5 min)

**Objectif** : Réaliser les mesures obligatoires et identifier les alertes

#### Mesures obligatoires (toutes tranches) :

**A. Pression artérielle** ❤️
- Saisir : Systolique / Diastolique (mmHg)
- Exemple : 140 / 88
- Cocher "Test réalisé"
- **Alertes automatiques** :
  - PA ≥ 140/90 → Alerte hypertension
  - PA ≥ 180/110 → 🚨 DRAPEAU ROUGE (urgence)

**B. Poids / Taille / IMC** ⚖️
- Saisir : Poids (kg) et Taille (m)
- Exemple : 72 kg, 1.68 m
- **IMC calculé automatiquement**
- Cocher "Test réalisé"
- **Alertes automatiques** :
  - IMC < 18.5 → Insuffisance pondérale
  - IMC ≥ 25 → Surpoids
  - IMC ≥ 30 → Obésité

#### Mesures conditionnelles :

**C. Test des 3 mots** (obligatoire 70+) 🧠
- Faire répéter 3 mots au patient
- Les redemander après 5 minutes
- Boutons : "Réussi (3/3)" ou "Échec (<3/3)"

**Autres tests** (selon alertes du questionnaire) :
- Test de Fagerström (si fumeur)
- 5 levers de chaise (si chute/mobilité)
- Voix chuchotée (si problème audition)
- Grille d'Amsler (si problème vue)

**Fin de phase** : Cliquer sur "Passer à la priorisation →"

**Temps estimé** : 5 minutes

---

### 7. Phase 2 : Priorisation et motivation (7 min)

**Objectif** : Co-construire les priorités avec le patient

#### A. Sélection des priorités

**Vue** : Liste de toutes les alertes détectées
- Alertes du questionnaire
- Alertes des mesures
- Codées par couleur

**Action** :
- Cliquer sur "Priorité 1" pour l'alerte principale
- (Optionnel) Cliquer sur "Priorité 2" pour une alerte secondaire
- Les alertes sélectionnées s'affichent en surbrillance

**Conseil** : 
- 💡 Choisir 1-2 priorités maximum
- Discuter avec le patient de ce qui lui semble le plus important
- Utiliser les "Phrases types" de la sidebar

#### B. Échelle de motivation (si priorité sélectionnée)

**Question** : "Sur une échelle de 0 à 10, à quel point êtes-vous motivé(e) pour changer cela ?"

**Action** : Déplacer le slider de 0 à 10
- 0 = Pas du tout motivé
- 10 = Très motivé

**Interprétation** :
- Score ≥ 7 → Motivation forte, encourager l'action immédiate
- Score 4-6 → Motivation modérée, identifier les freins
- Score < 4 → Motivation faible, explorer les raisons

#### C. Freins identifiés (optionnel)

**Question** : "Qu'est-ce qui pourrait vous empêcher d'agir ?"

**Exemples de freins** :
- Manque de temps
- Contraintes financières
- Contexte familial difficile
- Méconnaissance des ressources
- Peur de l'échec

**Action** : Saisir dans la zone de texte

**Fin de phase** : Cliquer sur "Générer le PPP →"

**Temps estimé** : 7 minutes

---

### 8. Phase 3 : Plan Personnalisé de Prévention (3 min)

**Objectif** : Co-construire le plan d'action

#### A. Objectifs

**Objectif prioritaire n°1** (obligatoire) :
- Pré-rempli automatiquement selon la priorité 1
- Exemples :
  - "Réduire puis arrêter le tabac"
  - "Augmenter l'activité physique quotidienne"
  - "Contrôler ma pression artérielle"
- Modifiable si besoin

**Objectif secondaire** (optionnel) :
- Si priorité 2 sélectionnée
- Même logique que l'objectif 1

#### B. Actions concrètes (2-3 recommandées)

Pour chaque action :

**Quoi ?** (obligatoire)
- Action concrète et mesurable
- Exemples :
  - "Appeler Tabac Info Service"
  - "Marcher 30 minutes par jour"
  - "Prendre RDV chez le médecin traitant"

**Quand ?** (optionnel)
- Échéance temporelle
- Exemples :
  - "Cette semaine"
  - "Dès demain"
  - "Dans les 15 jours"

**Comment ?** (optionnel)
- Moyens / ressources
- Exemples :
  - "Tel 3989"
  - "Le matin avant le travail"
  - "Avec mon conjoint"

**Gestion des actions** :
- Cliquer "+ Ajouter" pour ajouter une action (max 5)
- Cliquer sur l'icône poubelle pour supprimer

#### C. Points de suivi / Dépistages (optionnel)

**Exemples** :
- "Rendez-vous médecin traitant sous 1 mois"
- "Contrôle de la pression artérielle dans 15 jours"
- "Dépistage colorectal (50-74 ans)"
- "Mammographie (si femme 50+)"

**Fin de phase** : Cliquer sur "Générer le document final →"

**Temps estimé** : 3 minutes

---

### 9. Document PPP final

**Vue** : Document officiel complet prêt à imprimer

#### Sections du document :

1. **En-tête officiel**
   - République Française
   - Ministère de la Santé
   - Assurance Maladie
   - Titre coloré selon la tranche d'âge

2. **Informations bénéficiaire**
   - Nom, prénom, date de naissance, âge
   - Tranche d'âge

3. **Mesures cliniques réalisées**
   - Pression artérielle
   - Poids / Taille / IMC
   - Autres tests

4. **Objectifs de santé**
   - Objectif prioritaire (encadré jaune)
   - Objectif secondaire si présent (encadré violet)

5. **Actions concrètes**
   - Liste numérotée avec Quoi/Quand/Comment

6. **Ressources pour aider**
   - Numéros de téléphone (Tabac Info Service, etc.)
   - Sites web
   - Applications mobiles
   - Professionnels à consulter

7. **Points de suivi**
   - Dépistages recommandés
   - RDV de suivi

8. **Signatures et transmission**
   - Zone signature patient
   - Zone signature + cachet professionnel
   - Modes de transmission cochés

9. **Pied de page**
   - Date du bilan
   - Code acte RDP
   - Rémunération 30€
   - QR Code (accès ressources)

#### Actions disponibles :

**Mode de transmission** (cocher) :
- ☑️ Remis au patient (papier/PDF)
- ☐ MSSanté (médecin traitant)
- ☐ Dossier Médical Partagé

**Boutons d'action** :
1. **🖨️ Imprimer** : Ouvre la boîte de dialogue d'impression
   - Recommandé : Imprimer 2 exemplaires (patient + dossier)

2. **📥 Télécharger PDF** : Génère et télécharge le PDF
   - Nom du fichier : `PPP_NOM_Prenom_Date.pdf`
   - Permet de l'envoyer par email au patient ou au médecin

3. **🔄 Nouveau bilan** : Efface toutes les données et recommence
   - ⚠️ Confirmation requise (données perdues)

**Temps estimé** : 1 minute

---

## ⏱️ Récapitulatif timing (objectif 15 min)

| Phase | Durée cible | Activité |
|-------|-------------|----------|
| Préparation | 1 min | Saisie infos patient |
| Phase 1 | 5 min | Mesures cliniques |
| Phase 2 | 7 min | Priorisation et motivation |
| Phase 3 | 3 min | Construction PPP |
| Finalisation | 1 min | Impression et remise |
| **TOTAL** | **≤ 15 min** | **Objectif atteint** ✅ |

---

## 🚨 Drapeaux rouges - Situations urgentes

**Si détecté, INTERROMPRE le bilan et orienter immédiatement** :

| Condition | Action |
|-----------|--------|
| PA ≥ 180/110 mmHg | 🚑 Urgences ou SAMU 15 |
| Douleur thoracique | 🚑 SAMU 15 |
| Symptômes AVC | 🚑 SAMU 15 |
| Idées suicidaires | 📞 3114 (prévention suicide) |
| Perte de poids brutale | 👨‍⚕️ Médecin traitant en urgence |

**Le bilan n'est PAS facturé dans ces cas.**

---

## 💡 Astuces pour optimiser le temps

### Avant la consultation
1. ✉️ Envoyer l'autoquestionnaire par SMS/email
2. 📋 Demander au patient de l'imprimer et compléter
3. 🏥 Préparer le matériel (tensiomètre, balance, toise)

### Pendant la consultation
1. 🎯 Se concentrer sur 1-2 priorités maximum
2. 💬 Utiliser les "Phrases types" de la sidebar
3. ⏱️ Surveiller le timer (alertes à 7 et 12 min)
4. 📱 Laisser le patient répondre seul au questionnaire flash
5. 🚀 Pré-remplir au maximum (objectifs, actions)

### Après la consultation
1. 🖨️ Imprimer en 1 exemplaire (patient)
2. 📧 Envoyer le PDF par email si besoin
3. 📋 Noter le code RDP pour facturation
4. 🔄 Cliquer "Nouveau bilan" pour le patient suivant

---

## 🎨 Codes couleur des tranches d'âge

Les couleurs aident à identifier rapidement la tranche d'âge :

- 🟢 **Vert (#10B981)** = 18-25 ans
- 🔵 **Bleu (#3B82F6)** = 45-50 ans
- 🟣 **Violet (#8B5CF6)** = 60-65 ans
- 🟠 **Ambre (#F59E0B)** = 70-75 ans

**Visible sur** :
- Bouton de sélection
- Header de consultation
- Bordure du document PPP
- Boutons d'action

---

## 📞 Ressources intégrées

### Numéros utiles
- **3989** - Tabac Info Service (gratuit)
- **0 980 980 930** - Alcool Info Service
- **3114** - Numéro prévention suicide (24/7)
- **09 72 39 40 50** - SOS Amitié
- **0 800 235 236** - Fil Santé Jeunes

### Sites web
- tabac-info-service.fr
- alcool-info-service.fr
- mangerbouger.fr
- psycom.org
- filsantejeunes.com

### Applications
- Tabac Info Service
- Kwit
- Oz Ensemble (alcool)
- Mon Sherpa (santé mentale)
- Yuka (alimentation)

---

## ❓ FAQ - Questions fréquentes

**Q : Que faire si le patient refuse de prioriser ?**
R : Vous pouvez sélectionner vous-même 1 priorité ou noter "Patient non engagé" dans les freins.

**Q : Le timer dépasse 15 minutes, que faire ?**
R : Vous pouvez continuer (timer continue) ou finaliser rapidement le PPP.

**Q : Puis-je modifier le PPP après génération ?**
R : Non, vous devez revenir en Phase 3 (onglet). Sinon, générer un nouveau bilan.

**Q : Les données sont-elles sauvegardées ?**
R : Non, tout est local. Les données sont effacées quand vous cliquez "Nouveau bilan" ou fermez l'onglet.

**Q : Puis-je utiliser l'appli hors-ligne ?**
R : Oui, l'application fonctionne hors-ligne grâce au PWA. Seul l'envoi email nécessite une connexion.

**Q : Comment facturer le bilan ?**
R : Code acte **RDP**, rémunération **30€**. À saisir dans votre logiciel métier.

**Q : Combien de fois puis-je faire le bilan pour un même patient ?**
R : 1 fois par tranche d'âge (réglementation Assurance Maladie).

---

## 🔒 Confidentialité et RGPD

✅ **Conformité totale** :
- Aucune donnée envoyée à un serveur
- Tout le traitement en local (navigateur)
- Pas de cookies de tracking
- Données effacées à la fin de session
- PDF généré côté client uniquement

---

## 🆘 Support

Pour toute question ou problème technique, consultez le fichier README.md ou la documentation technique.

**Bon bilan ! 🎯**
