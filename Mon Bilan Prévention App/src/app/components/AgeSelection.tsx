import { useAppStore } from '@/store/useAppStore';
import { AGE_BRACKETS } from '@/data/constants';
import { AgeBracket } from '@/types';
import { Button } from '@/app/components/ui/button';
import { Clock } from 'lucide-react';

export function AgeSelection() {
  const { setAgeBracket, setCurrentStep } = useAppStore();

  const handleSelectAge = (bracket: AgeBracket) => {
    setAgeBracket(bracket);
    setCurrentStep('patient');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl mb-4">Mon Bilan Prévention</h1>
          <p className="text-xl text-gray-600 mb-4">
            Outil numérique d'aide à la consultation
          </p>
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-6 py-3 rounded-full">
            <Clock className="w-5 h-5" />
            <span className="font-semibold">Objectif : 15 minutes</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl mb-6 text-center">
            Sélectionnez la tranche d'âge du patient
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(AGE_BRACKETS).map(([key, data]) => (
              <Button
                key={key}
                onClick={() => handleSelectAge(key as AgeBracket)}
                className="h-auto py-8 flex flex-col gap-3 text-left hover:scale-105 transition-transform"
                style={{ backgroundColor: data.color }}
              >
                <span className="text-2xl font-bold">{data.label}</span>
                <div className="text-sm opacity-90 space-y-1">
                  <div className="font-semibold">Thématiques prioritaires :</div>
                  <ul className="list-disc list-inside space-y-0.5">
                    {data.focusPrioritaires.map((focus, i) => (
                      <li key={i}>{focus}</li>
                    ))}
                  </ul>
                </div>
              </Button>
            ))}
          </div>
        </div>

        <div className="text-center mt-8 text-gray-600 text-sm">
          <p>Code acte : RDP | Rémunération : 30€</p>
          <p className="mt-1">
            Ce bilan ne peut être réalisé qu'une fois par tranche d'âge
          </p>
        </div>
      </div>
    </div>
  );
}
