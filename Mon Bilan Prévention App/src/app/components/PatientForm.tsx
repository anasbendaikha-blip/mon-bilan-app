import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { AGE_BRACKETS } from '@/data/constants';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/app/components/ui/radio-group';
import { ArrowLeft } from 'lucide-react';
import { Sex } from '@/types';

export function PatientForm() {
  const { ageBracket, patient, setPatient, setCurrentStep } = useAppStore();
  const [showOptional, setShowOptional] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patient.nom || !patient.prenom || !patient.dateNaissance) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }
    setCurrentStep('mode');
  };

  if (!ageBracket) return null;

  const bracketData = AGE_BRACKETS[ageBracket];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4">
        <Button
          variant="ghost"
          onClick={() => setCurrentStep('age')}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour
        </Button>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center gap-4 mb-6">
            <div
              className="w-3 h-12 rounded"
              style={{ backgroundColor: bracketData.color }}
            />
            <div>
              <h1 className="text-2xl">Informations patient</h1>
              <p className="text-gray-600">Tranche d'âge : {bracketData.label}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="nom">
                  Nom <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nom"
                  value={patient.nom}
                  onChange={(e) => setPatient({ nom: e.target.value })}
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="prenom">
                  Prénom <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="prenom"
                  value={patient.prenom}
                  onChange={(e) => setPatient({ prenom: e.target.value })}
                  required
                  className="mt-1"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="dateNaissance">
                  Date de naissance <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="dateNaissance"
                  type="date"
                  value={patient.dateNaissance ? patient.dateNaissance.toISOString().split('T')[0] : ''}
                  onChange={(e) => setPatient({ dateNaissance: e.target.value ? new Date(e.target.value) : null })}
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <Label>
                  Sexe <span className="text-red-500">*</span>
                </Label>
                <RadioGroup
                  value={patient.sexe}
                  onValueChange={(value) => setPatient({ sexe: value as Sex })}
                  className="flex gap-4 mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="H" id="sexe-h" />
                    <Label htmlFor="sexe-h">Homme</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="F" id="sexe-f" />
                    <Label htmlFor="sexe-f">Femme</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="A" id="sexe-a" />
                    <Label htmlFor="sexe-a">Autre</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            <div>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setShowOptional(!showOptional)}
                className="text-sm"
              >
                {showOptional ? '− Masquer' : '+ Ajouter'} les informations optionnelles
              </Button>
            </div>

            {showOptional && (
              <div className="space-y-4 border-t pt-4">
                <div>
                  <Label htmlFor="adresse">Adresse</Label>
                  <Input
                    id="adresse"
                    value={patient.adresse || ''}
                    onChange={(e) => setPatient({ adresse: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="telephone">Téléphone</Label>
                    <Input
                      id="telephone"
                      type="tel"
                      value={patient.telephone || ''}
                      onChange={(e) => setPatient({ telephone: e.target.value })}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={patient.email || ''}
                      onChange={(e) => setPatient({ email: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="border-t pt-4 mt-4">
                  <h3 className="font-semibold mb-3">Médecin traitant</h3>
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="mt-nom">Nom du médecin</Label>
                      <Input
                        id="mt-nom"
                        value={patient.medecinTraitant?.nom || ''}
                        onChange={(e) => setPatient({
                          medecinTraitant: { ...patient.medecinTraitant, nom: e.target.value },
                        })}
                        className="mt-1"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="mt-tel">Téléphone</Label>
                        <Input
                          id="mt-tel"
                          type="tel"
                          value={patient.medecinTraitant?.telephone || ''}
                          onChange={(e) => setPatient({
                            medecinTraitant: { ...patient.medecinTraitant, telephone: e.target.value },
                          })}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="mt-email">Email</Label>
                        <Input
                          id="mt-email"
                          type="email"
                          value={patient.medecinTraitant?.email || ''}
                          onChange={(e) => setPatient({
                            medecinTraitant: { ...patient.medecinTraitant, email: e.target.value },
                          })}
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setCurrentStep('age')}
              >
                Retour
              </Button>
              <Button
                type="submit"
                className="flex-1"
                style={{ backgroundColor: bracketData.color }}
              >
                Continuer
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
