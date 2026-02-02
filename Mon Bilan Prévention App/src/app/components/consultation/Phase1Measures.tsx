import { useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { AGE_BRACKETS } from '@/data/constants';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Badge } from '@/app/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { AlertCircle, CheckCircle2, Heart, Weight, Activity } from 'lucide-react';

export function Phase1Measures() {
  const { 
    ageBracket, 
    patient,
    mesures, 
    alertes,
    setMesures, 
    calculateIMC,
    setConsultationPhase,
    addAlerte,
  } = useAppStore();

  const age = patient.dateNaissance 
    ? new Date().getFullYear() - patient.dateNaissance.getFullYear()
    : 0;

  useEffect(() => {
    calculateIMC();
  }, [mesures.poids, mesures.taille, calculateIMC]);

  // Check for alerts when measures change
  useEffect(() => {
    // Blood pressure alerts
    if (mesures.paSystolique && mesures.paDiastolique) {
      if (mesures.paSystolique >= 180 || mesures.paDiastolique >= 110) {
        const existingAlert = alertes.find(a => a.id === 'pa-critical');
        if (!existingAlert) {
          addAlerte({
            id: 'pa-critical',
            type: 'urgence',
            label: '⚠️ URGENCE - PA ≥ 180/110 - Orienter vers les urgences',
            source: 'mesure',
            isRedFlag: true,
          });
        }
      } else if (mesures.paSystolique >= 140 || mesures.paDiastolique >= 90) {
        const existingAlert = alertes.find(a => a.id === 'pa-elevated');
        if (!existingAlert) {
          addAlerte({
            id: 'pa-elevated',
            type: 'hypertension',
            label: 'Hypertension artérielle (PA ≥ 140/90)',
            source: 'mesure',
          });
        }
      }
    }

    // IMC alerts
    if (mesures.imc) {
      if (mesures.imc >= 30) {
        const existingAlert = alertes.find(a => a.id === 'imc-obesity');
        if (!existingAlert) {
          addAlerte({
            id: 'imc-obesity',
            type: 'obesite',
            label: `Obésité (IMC ${mesures.imc})`,
            source: 'mesure',
          });
        }
      } else if (mesures.imc >= 25) {
        const existingAlert = alertes.find(a => a.id === 'imc-overweight');
        if (!existingAlert) {
          addAlerte({
            id: 'imc-overweight',
            type: 'surpoids',
            label: `Surpoids (IMC ${mesures.imc})`,
            source: 'mesure',
          });
        }
      } else if (mesures.imc < 18.5) {
        const existingAlert = alertes.find(a => a.id === 'imc-underweight');
        if (!existingAlert) {
          addAlerte({
            id: 'imc-underweight',
            type: 'maigreur',
            label: `Insuffisance pondérale (IMC ${mesures.imc})`,
            source: 'mesure',
          });
        }
      }
    }
  }, [mesures.paSystolique, mesures.paDiastolique, mesures.imc]);

  if (!ageBracket) return null;

  const bracketData = AGE_BRACKETS[ageBracket];

  const toggleTest = (test: string) => {
    const isRealised = mesures.testsRealises.includes(test);
    setMesures({
      testsRealises: isRealised 
        ? mesures.testsRealises.filter(t => t !== test)
        : [...mesures.testsRealises, test],
    });
  };

  const getIMCStatus = () => {
    if (!mesures.imc) return null;
    if (mesures.imc < 18.5) return { text: 'Insuffisance pondérale', color: 'text-orange-600' };
    if (mesures.imc < 25) return { text: 'Poids normal', color: 'text-emerald-600' };
    if (mesures.imc < 30) return { text: 'Surpoids', color: 'text-orange-600' };
    return { text: 'Obésité', color: 'text-red-600' };
  };

  const imcStatus = getIMCStatus();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-2">Phase 1 : Mesures cliniques</h2>
        <p className="text-gray-600 text-sm">
          Réalisez les mesures obligatoires et conditionnelles selon le profil du patient
        </p>
      </div>

      {/* Blood Pressure */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-500" />
              Pression artérielle
            </div>
            <div className="flex items-center gap-2">
              <Badge>Obligatoire</Badge>
              <Checkbox
                checked={mesures.testsRealises.includes('pa')}
                onCheckedChange={() => toggleTest('pa')}
              />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="pa-sys">Systolique (mmHg)</Label>
              <Input
                id="pa-sys"
                type="number"
                value={mesures.paSystolique || ''}
                onChange={(e) => setMesures({ paSystolique: e.target.value ? Number(e.target.value) : undefined })}
                className="mt-1"
                placeholder="Ex: 120"
              />
            </div>
            <div>
              <Label htmlFor="pa-dia">Diastolique (mmHg)</Label>
              <Input
                id="pa-dia"
                type="number"
                value={mesures.paDiastolique || ''}
                onChange={(e) => setMesures({ paDiastolique: e.target.value ? Number(e.target.value) : undefined })}
                className="mt-1"
                placeholder="Ex: 80"
              />
            </div>
          </div>
          {mesures.paSystolique && mesures.paDiastolique && (
            <div className="mt-3 p-3 bg-gray-50 rounded">
              <div className="flex items-center gap-2">
                {mesures.paSystolique >= 140 || mesures.paDiastolique >= 90 ? (
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                )}
                <span className="font-semibold">
                  {mesures.paSystolique}/{mesures.paDiastolique} mmHg
                </span>
                {mesures.paSystolique >= 140 || mesures.paDiastolique >= 90 && (
                  <span className="text-sm text-orange-600">⚠️ Élevée</span>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Weight/Height/BMI */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Weight className="w-5 h-5 text-blue-500" />
              Poids / Taille / IMC
            </div>
            <div className="flex items-center gap-2">
              <Badge>Obligatoire</Badge>
              <Checkbox
                checked={mesures.testsRealises.includes('poids_taille')}
                onCheckedChange={() => toggleTest('poids_taille')}
              />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <Label htmlFor="poids">Poids (kg)</Label>
              <Input
                id="poids"
                type="number"
                step="0.1"
                value={mesures.poids || ''}
                onChange={(e) => setMesures({ poids: e.target.value ? Number(e.target.value) : undefined })}
                className="mt-1"
                placeholder="Ex: 70"
              />
            </div>
            <div>
              <Label htmlFor="taille">Taille (m)</Label>
              <Input
                id="taille"
                type="number"
                step="0.01"
                value={mesures.taille || ''}
                onChange={(e) => setMesures({ taille: e.target.value ? Number(e.target.value) : undefined })}
                className="mt-1"
                placeholder="Ex: 1.70"
              />
            </div>
          </div>
          {mesures.imc && imcStatus && (
            <div className="p-4 bg-gray-50 rounded">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">IMC calculé :</span>
                <div className="text-right">
                  <div className="text-2xl font-bold">{mesures.imc}</div>
                  <div className={`text-sm font-semibold ${imcStatus.color}`}>
                    {imcStatus.text}
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Conditional Tests */}
      {age >= 70 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-purple-500" />
                Test des 3 mots (Cognition)
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline">Obligatoire 70+</Badge>
                <Checkbox
                  checked={mesures.testsRealises.includes('test3Mots')}
                  onCheckedChange={() => toggleTest('test3Mots')}
                />
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-3">
              Faire répéter 3 mots au patient, puis les redemander après 5 minutes
            </p>
            <div className="space-y-2">
              <Label>Résultat</Label>
              <div className="flex gap-4">
                <Button
                  variant={mesures.test3Mots === true ? 'default' : 'outline'}
                  onClick={() => setMesures({ test3Mots: true })}
                  className="flex-1"
                >
                  ✓ Réussi (3/3)
                </Button>
                <Button
                  variant={mesures.test3Mots === false ? 'default' : 'outline'}
                  onClick={() => setMesures({ test3Mots: false })}
                  className="flex-1"
                >
                  ✗ Échec (&lt;3/3)
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Navigation */}
      <div className="flex justify-end pt-4">
        <Button
          onClick={() => setConsultationPhase(2)}
          style={{ backgroundColor: bracketData.color }}
        >
          Passer à la priorisation →
        </Button>
      </div>
    </div>
  );
}