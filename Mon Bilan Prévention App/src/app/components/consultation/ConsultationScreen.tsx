import { useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { AGE_BRACKETS } from '@/data/constants';
import { Button } from '@/app/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { ArrowLeft } from 'lucide-react';
import { Timer } from './Timer';
import { AlertsSidebar } from './AlertsSidebar';
import { Phase1Measures } from './Phase1Measures';
import { Phase2Prioritization } from './Phase2Prioritization';
import { Phase3PPP } from './Phase3PPP';

export function ConsultationScreen() {
  const { 
    ageBracket, 
    patient, 
    consultationPhase, 
    setConsultationPhase,
    setCurrentStep,
    tickTimer,
  } = useAppStore();

  useEffect(() => {
    const interval = setInterval(() => {
      tickTimer();
    }, 1000);
    return () => clearInterval(interval);
  }, [tickTimer]);

  if (!ageBracket) return null;

  const bracketData = AGE_BRACKETS[ageBracket];
  const fullName = `${patient.prenom} ${patient.nom.toUpperCase()}`;
  const age = patient.dateNaissance 
    ? new Date().getFullYear() - patient.dateNaissance.getFullYear()
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div 
        className="text-white p-4 shadow-lg"
        style={{ backgroundColor: bracketData.color }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => setCurrentStep('mode')}
              className="text-white hover:bg-white/20"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-xl font-semibold">{fullName}</h1>
              <p className="text-sm opacity-90">
                {bracketData.label} • {age} ans
              </p>
            </div>
          </div>

          <Timer />
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <Tabs
                value={`phase${consultationPhase}`}
                onValueChange={(value) => setConsultationPhase(parseInt(value.replace('phase', '')) as 1 | 2 | 3)}
              >
                <TabsList className="grid w-full grid-cols-3 mb-6">
                  <TabsTrigger value="phase1" className="text-sm">
                    ❶ Mesures (5 min)
                  </TabsTrigger>
                  <TabsTrigger value="phase2" className="text-sm">
                    ❷ Priorisation (7 min)
                  </TabsTrigger>
                  <TabsTrigger value="phase3" className="text-sm">
                    ❸ PPP (3 min)
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="phase1">
                  <Phase1Measures />
                </TabsContent>

                <TabsContent value="phase2">
                  <Phase2Prioritization />
                </TabsContent>

                <TabsContent value="phase3">
                  <Phase3PPP />
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <AlertsSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
