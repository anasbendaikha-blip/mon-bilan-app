import { useAppStore } from '@/store/useAppStore';
import { AGE_BRACKETS } from '@/data/constants';
import { Button } from '@/app/components/ui/button';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { Slider } from '@/app/components/ui/slider';
import { Badge } from '@/app/components/ui/badge';
import { Target, TrendingUp } from 'lucide-react';

export function Phase2Prioritization() {
  const { 
    ageBracket,
    alertes,
    motivation,
    freins,
    setMotivation,
    setFreins,
    toggleAlertePriorite,
    setConsultationPhase,
  } = useAppStore();

  if (!ageBracket) return null;

  const bracketData = AGE_BRACKETS[ageBracket];
  const nonRedFlagAlertes = alertes.filter(a => !a.isRedFlag);
  const priorite1 = alertes.find(a => a.priorite === 1);
  const priorite2 = alertes.find(a => a.priorite === 2);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-2">Phase 2 : Priorisation et motivation</h2>
        <p className="text-gray-600 text-sm">
          Discutez avec le patient et sélectionnez 1-2 priorités d'action
        </p>
      </div>

      {/* Alerts List */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Target className="w-5 h-5" />
          <h3 className="font-semibold">
            Alertes identifiées ({nonRedFlagAlertes.length})
          </h3>
        </div>

        {nonRedFlagAlertes.length === 0 ? (
          <div className="p-8 text-center bg-emerald-50 rounded-lg">
            <div className="text-4xl mb-2">✓</div>
            <p className="text-emerald-800 font-semibold">
              Aucune alerte majeure détectée
            </p>
            <p className="text-sm text-emerald-600 mt-1">
              Focus sur le maintien des bonnes habitudes
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-gray-600 mb-3">
              💡 Cliquez sur les alertes pour les définir comme priorité 1 ou 2
            </p>
            <div className="grid grid-cols-1 gap-2">
              {nonRedFlagAlertes.map((alerte) => (
                <div
                  key={alerte.id}
                  className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                    alerte.priorite === 1
                      ? 'border-amber-500 bg-amber-50'
                      : alerte.priorite === 2
                      ? 'border-violet-500 bg-violet-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{alerte.label}</span>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant={alerte.priorite === 1 ? 'default' : 'outline'}
                        onClick={() => toggleAlertePriorite(alerte.id, 1)}
                        className={alerte.priorite === 1 ? 'bg-amber-500 hover:bg-amber-600' : ''}
                      >
                        Priorité 1
                      </Button>
                      <Button
                        size="sm"
                        variant={alerte.priorite === 2 ? 'default' : 'outline'}
                        onClick={() => toggleAlertePriorite(alerte.id, 2)}
                        className={alerte.priorite === 2 ? 'bg-violet-500 hover:bg-violet-600' : ''}
                      >
                        Priorité 2
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Selected Priorities Summary */}
      {(priorite1 || priorite2) && (
        <div className="p-4 bg-blue-50 rounded-lg">
          <h4 className="font-semibold mb-2">Priorités sélectionnées :</h4>
          <div className="space-y-2">
            {priorite1 && (
              <div className="flex items-center gap-2">
                <Badge className="bg-amber-500">P1</Badge>
                <span className="font-medium">{priorite1.label}</span>
              </div>
            )}
            {priorite2 && (
              <div className="flex items-center gap-2">
                <Badge className="bg-violet-500">P2</Badge>
                <span className="font-medium">{priorite2.label}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Motivation Scale */}
      {priorite1 && (
        <div className="p-6 bg-white border-2 border-gray-200 rounded-lg">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5" />
            <Label className="text-base font-semibold">
              Échelle de motivation (priorité 1)
            </Label>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            "Sur une échelle de 0 à 10, à quel point êtes-vous motivé(e) pour changer cela ?"
          </p>
          <div className="space-y-4">
            <Slider
              value={[motivation || 5]}
              onValueChange={(value) => setMotivation(value[0])}
              max={10}
              step={1}
              className="py-4"
            />
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Pas du tout motivé</span>
              <span className="text-2xl font-bold" style={{ color: bracketData.color }}>
                {motivation || 5} / 10
              </span>
              <span className="text-gray-500">Très motivé</span>
            </div>
          </div>
        </div>
      )}

      {/* Barriers */}
      <div>
        <Label htmlFor="freins" className="text-base font-semibold">
          Freins identifiés (optionnel)
        </Label>
        <p className="text-sm text-gray-600 mb-2">
          Qu'est-ce qui pourrait empêcher le patient d'agir ?
        </p>
        <Textarea
          id="freins"
          value={freins || ''}
          onChange={(e) => setFreins(e.target.value)}
          placeholder="Ex: Manque de temps, contexte familial difficile, contraintes financières..."
          className="min-h-24"
        />
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-4">
        <Button
          variant="outline"
          onClick={() => setConsultationPhase(1)}
        >
          ← Retour aux mesures
        </Button>
        <Button
          onClick={() => setConsultationPhase(3)}
          style={{ backgroundColor: bracketData.color }}
          disabled={!priorite1 && nonRedFlagAlertes.length > 0}
        >
          Générer le PPP →
        </Button>
      </div>

      {!priorite1 && nonRedFlagAlertes.length > 0 && (
        <p className="text-sm text-orange-600 text-center">
          ⚠️ Veuillez sélectionner au moins une priorité pour continuer
        </p>
      )}
    </div>
  );
}
