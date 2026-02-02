import { useEffect, useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { AGE_BRACKETS } from '@/data/constants';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { Plus, Trash2 } from 'lucide-react';
import { Action } from '@/types';

export function Phase3PPP() {
  const { 
    ageBracket,
    alertes,
    setCurrentStep,
    setConsultationPhase,
    setPPP,
  } = useAppStore();

  const priorite1 = alertes.find(a => a.priorite === 1);
  const priorite2 = alertes.find(a => a.priorite === 2);

  const [objectif1, setObjectif1] = useState('');
  const [objectif2, setObjectif2] = useState('');
  const [actions, setActions] = useState<Action[]>([
    { action: '', quand: '', comment: '' },
  ]);
  const [suivi, setSuivi] = useState('');

  useEffect(() => {
    if (priorite1 && !objectif1) {
      // Generate default objective based on priority
      const defaultObjectives: Record<string, string> = {
        'tabac': 'Réduire puis arrêter le tabac',
        'alcool': 'Diminuer la consommation d\'alcool',
        'sedentarite': 'Augmenter l\'activité physique quotidienne',
        'alimentation': 'Améliorer l\'équilibre alimentaire',
        'sante_mentale': 'Prendre soin de ma santé mentale',
        'hypertension': 'Contrôler ma pression artérielle',
        'surpoids': 'Perdre du poids progressivement',
        'obesite': 'Perdre du poids avec accompagnement',
      };
      setObjectif1(defaultObjectives[priorite1.type] || `Améliorer : ${priorite1.label}`);
    }
    if (priorite2 && !objectif2) {
      const defaultObjectives: Record<string, string> = {
        'tabac': 'Réduire puis arrêter le tabac',
        'alcool': 'Diminuer la consommation d\'alcool',
        'sedentarite': 'Augmenter l\'activité physique quotidienne',
        'alimentation': 'Améliorer l\'équilibre alimentaire',
        'sante_mentale': 'Prendre soin de ma santé mentale',
      };
      setObjectif2(defaultObjectives[priorite2.type] || `Améliorer : ${priorite2.label}`);
    }
  }, [priorite1, priorite2, objectif1, objectif2]);

  if (!ageBracket) return null;

  const bracketData = AGE_BRACKETS[ageBracket];

  const addAction = () => {
    setActions([...actions, { action: '', quand: '', comment: '' }]);
  };

  const removeAction = (index: number) => {
    setActions(actions.filter((_, i) => i !== index));
  };

  const updateAction = (index: number, field: keyof Action, value: string) => {
    const newActions = [...actions];
    newActions[index] = { ...newActions[index], [field]: value };
    setActions(newActions);
  };

  const handleGeneratePPP = () => {
    setPPP({
      objectif1,
      objectif2: objectif2 || undefined,
      actions: actions.filter(a => a.action.trim() !== ''),
      suivi: suivi || undefined,
      dateCreation: new Date(),
      transmission: { mssante: false, dmp: false, patient: true },
      signatures: { patient: false, professionnel: false },
    });
    setCurrentStep('ppp');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-2">Phase 3 : Plan Personnalisé de Prévention</h2>
        <p className="text-gray-600 text-sm">
          Co-construisez le PPP avec le patient
        </p>
      </div>

      {/* Objectives */}
      <div className="space-y-4">
        <div>
          <Label htmlFor="objectif1" className="text-base font-semibold">
            Objectif prioritaire n°1 <span className="text-red-500">*</span>
          </Label>
          <Input
            id="objectif1"
            value={objectif1}
            onChange={(e) => setObjectif1(e.target.value)}
            className="mt-2"
            placeholder="Ex: Réduire puis arrêter le tabac"
          />
          {priorite1 && (
            <p className="text-sm text-gray-500 mt-1">
              Lié à : {priorite1.label}
            </p>
          )}
        </div>

        {priorite2 && (
          <div>
            <Label htmlFor="objectif2" className="text-base font-semibold">
              Objectif secondaire (optionnel)
            </Label>
            <Input
              id="objectif2"
              value={objectif2}
              onChange={(e) => setObjectif2(e.target.value)}
              className="mt-2"
              placeholder="Ex: Augmenter l'activité physique"
            />
            <p className="text-sm text-gray-500 mt-1">
              Lié à : {priorite2.label}
            </p>
          </div>
        )}
      </div>

      {/* Actions */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <Label className="text-base font-semibold">
            Actions concrètes (2-3 recommandées)
          </Label>
          <Button
            size="sm"
            variant="outline"
            onClick={addAction}
            disabled={actions.length >= 5}
          >
            <Plus className="w-4 h-4 mr-1" />
            Ajouter
          </Button>
        </div>

        <div className="space-y-4">
          {actions.map((action, index) => (
            <div key={index} className="p-4 border-2 border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-sm">Action {index + 1}</span>
                {actions.length > 1 && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => removeAction(index)}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                )}
              </div>

              <div className="space-y-3">
                <div>
                  <Label htmlFor={`action-${index}`}>Quoi ?</Label>
                  <Input
                    id={`action-${index}`}
                    value={action.action}
                    onChange={(e) => updateAction(index, 'action', e.target.value)}
                    placeholder="Ex: Appeler Tabac Info Service"
                    className="mt-1"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor={`quand-${index}`}>Quand ?</Label>
                    <Input
                      id={`quand-${index}`}
                      value={action.quand || ''}
                      onChange={(e) => updateAction(index, 'quand', e.target.value)}
                      placeholder="Ex: Cette semaine"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor={`comment-${index}`}>Comment ?</Label>
                    <Input
                      id={`comment-${index}`}
                      value={action.comment || ''}
                      onChange={(e) => updateAction(index, 'comment', e.target.value)}
                      placeholder="Ex: Tel 3989"
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Follow-up */}
      <div>
        <Label htmlFor="suivi" className="text-base font-semibold">
          Points de suivi / Dépistages recommandés
        </Label>
        <Textarea
          id="suivi"
          value={suivi}
          onChange={(e) => setSuivi(e.target.value)}
          placeholder="Ex: Rendez-vous médecin traitant sous 1 mois, Contrôle PA, Dépistage colorectal..."
          className="mt-2 min-h-24"
        />
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-4">
        <Button
          variant="outline"
          onClick={() => setConsultationPhase(2)}
        >
          ← Retour à la priorisation
        </Button>
        <Button
          onClick={handleGeneratePPP}
          style={{ backgroundColor: bracketData.color }}
          disabled={!objectif1.trim() || actions.filter(a => a.action.trim()).length === 0}
        >
          Générer le document final →
        </Button>
      </div>

      {(!objectif1.trim() || actions.filter(a => a.action.trim()).length === 0) && (
        <p className="text-sm text-orange-600 text-center">
          ⚠️ Veuillez remplir au moins l'objectif 1 et une action
        </p>
      )}
    </div>
  );
}
