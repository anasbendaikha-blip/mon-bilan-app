import { useAppStore } from '@/store/useAppStore';
import { AGE_BRACKETS } from '@/data/constants';
import { Button } from '@/app/components/ui/button';
import { ArrowLeft, CheckCircle, FileQuestion } from 'lucide-react';

export function ModeSelection() {
  const { ageBracket, setCurrentStep, startTimer } = useAppStore();

  if (!ageBracket) return null;

  const bracketData = AGE_BRACKETS[ageBracket];

  const handleDirectConsultation = () => {
    startTimer();
    setCurrentStep('consultation');
  };

  const handleQuestionnaire = () => {
    setCurrentStep('questionnaire');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-3xl w-full">
        <Button
          variant="ghost"
          onClick={() => setCurrentStep('patient')}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour
        </Button>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center gap-4 mb-8">
            <div
              className="w-3 h-12 rounded"
              style={{ backgroundColor: bracketData.color }}
            />
            <div>
              <h1 className="text-2xl">Choix du mode de consultation</h1>
              <p className="text-gray-600">
                Le patient a-t-il complété l'autoquestionnaire ?
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              onClick={handleDirectConsultation}
              className="border-2 border-gray-200 rounded-xl p-8 hover:border-emerald-500 hover:bg-emerald-50 transition-all text-left group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-emerald-100 rounded-lg group-hover:bg-emerald-200 transition-colors">
                  <CheckCircle className="w-8 h-8 text-emerald-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">
                    Oui, c'est complété
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Passer directement à la consultation (recommandé)
                  </p>
                </div>
              </div>
              <div className="text-sm text-gray-500">
                • Gain de temps optimal<br />
                • Alertes pré-identifiées<br />
                • Focus sur la priorisation
              </div>
            </button>

            <button
              onClick={handleQuestionnaire}
              className="border-2 border-gray-200 rounded-xl p-8 hover:border-blue-500 hover:bg-blue-50 transition-all text-left group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                  <FileQuestion className="w-8 h-8 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">
                    Non → Questionnaire Flash
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Le patient répond aux questions (3 min)
                  </p>
                </div>
              </div>
              <div className="text-sm text-gray-500">
                • 12-15 questions<br />
                • Interface tactile simple<br />
                • Alertes automatiques
              </div>
            </button>
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              💡 <strong>Astuce :</strong> Pour optimiser le temps, envoyez l'autoquestionnaire 
              par SMS/email avant le rendez-vous
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
