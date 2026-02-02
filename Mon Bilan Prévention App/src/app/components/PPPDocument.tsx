import { useRef } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { AGE_BRACKETS, RESSOURCES } from '@/data/constants';
import { Button } from '@/app/components/ui/button';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Label } from '@/app/components/ui/label';
import { QRCodeSVG } from 'qrcode.react';
import { Printer, Mail, Download, RotateCcw } from 'lucide-react';
import jsPDF from 'jspdf';

export function PPPDocument() {
  const { 
    ageBracket, 
    patient, 
    mesures, 
    alertes,
    ppp,
    setPPP,
    reset,
  } = useAppStore();

  const documentRef = useRef<HTMLDivElement>(null);

  if (!ageBracket || !ppp) return null;

  const bracketData = AGE_BRACKETS[ageBracket];
  const age = patient.dateNaissance 
    ? new Date().getFullYear() - patient.dateNaissance.getFullYear()
    : 0;

  const priorityAlertes = alertes.filter(a => a.priorite);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF('p', 'mm', 'a4');
    const pageWidth = doc.internal.pageSize.getWidth();
    let yPosition = 20;

    // Header
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('MON BILAN PRÉVENTION', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 10;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Plan Personnalisé de Prévention', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 15;

    // Patient Info
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Informations bénéficiaire', 15, yPosition);
    yPosition += 7;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Nom : ${patient.nom} ${patient.prenom}`, 15, yPosition);
    yPosition += 5;
    doc.text(`Date de naissance : ${patient.dateNaissance?.toLocaleDateString('fr-FR')}`, 15, yPosition);
    yPosition += 5;
    doc.text(`Âge : ${age} ans (${bracketData.label})`, 15, yPosition);
    yPosition += 10;

    // Measures
    doc.setFont('helvetica', 'bold');
    doc.text('Mesures cliniques réalisées', 15, yPosition);
    yPosition += 7;
    doc.setFont('helvetica', 'normal');
    if (mesures.paSystolique && mesures.paDiastolique) {
      doc.text(`• Pression artérielle : ${mesures.paSystolique}/${mesures.paDiastolique} mmHg`, 15, yPosition);
      yPosition += 5;
    }
    if (mesures.poids && mesures.taille) {
      doc.text(`• Poids : ${mesures.poids} kg | Taille : ${mesures.taille} m | IMC : ${mesures.imc}`, 15, yPosition);
      yPosition += 5;
    }
    yPosition += 5;

    // Objectives
    doc.setFont('helvetica', 'bold');
    doc.text('Objectifs de santé', 15, yPosition);
    yPosition += 7;
    doc.setFont('helvetica', 'normal');
    doc.text(`1. ${ppp.objectif1}`, 15, yPosition);
    yPosition += 5;
    if (ppp.objectif2) {
      doc.text(`2. ${ppp.objectif2}`, 15, yPosition);
      yPosition += 5;
    }
    yPosition += 5;

    // Actions
    doc.setFont('helvetica', 'bold');
    doc.text('Actions concrètes', 15, yPosition);
    yPosition += 7;
    doc.setFont('helvetica', 'normal');
    ppp.actions.forEach((action, i) => {
      const actionText = `${i + 1}. ${action.action}`;
      const lines = doc.splitTextToSize(actionText, pageWidth - 30);
      lines.forEach((line: string) => {
        if (yPosition > 270) {
          doc.addPage();
          yPosition = 20;
        }
        doc.text(line, 15, yPosition);
        yPosition += 5;
      });
      if (action.quand || action.comment) {
        doc.setFontSize(9);
        const details = `   Quand : ${action.quand || '-'} | Comment : ${action.comment || '-'}`;
        doc.text(details, 15, yPosition);
        yPosition += 5;
        doc.setFontSize(10);
      }
    });
    yPosition += 5;

    // Footer
    yPosition = 270;
    doc.setFontSize(8);
    doc.text(`Date : ${new Date().toLocaleDateString('fr-FR')}`, 15, yPosition);
    doc.text(`Code acte : RDP | Rémunération : 30€`, 15, yPosition + 5);

    doc.save(`PPP_${patient.nom}_${patient.prenom}_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const handleNewBilan = () => {
    if (confirm('Êtes-vous sûr de vouloir commencer un nouveau bilan ? Les données actuelles seront effacées.')) {
      reset();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 print:p-0">
      {/* Action Bar (hidden in print) */}
      <div className="max-w-4xl mx-auto mb-4 print:hidden">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold mb-3">Mode de transmission</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="trans-patient"
                    checked={ppp.transmission.patient}
                    onCheckedChange={(checked) => 
                      setPPP({ transmission: { ...ppp.transmission, patient: !!checked } })
                    }
                  />
                  <Label htmlFor="trans-patient">Remis au patient (papier/PDF)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="trans-mssante"
                    checked={ppp.transmission.mssante}
                    onCheckedChange={(checked) => 
                      setPPP({ transmission: { ...ppp.transmission, mssante: !!checked } })
                    }
                  />
                  <Label htmlFor="trans-mssante">MSSanté (médecin traitant)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="trans-dmp"
                    checked={ppp.transmission.dmp}
                    onCheckedChange={(checked) => 
                      setPPP({ transmission: { ...ppp.transmission, dmp: !!checked } })
                    }
                  />
                  <Label htmlFor="trans-dmp">Dossier Médical Partagé</Label>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Actions</h3>
              <div className="flex flex-col gap-2">
                <Button onClick={handlePrint} className="w-full">
                  <Printer className="w-4 h-4 mr-2" />
                  Imprimer
                </Button>
                <Button onClick={handleDownloadPDF} variant="outline" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Télécharger PDF
                </Button>
                <Button onClick={handleNewBilan} variant="outline" className="w-full">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Nouveau bilan
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PPP Document */}
      <div ref={documentRef} className="max-w-4xl mx-auto bg-white shadow-lg print:shadow-none">
        {/* Official Header */}
        <div className="border-b-4 p-6 print:p-4" style={{ borderColor: bracketData.color }}>
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-gray-600 mb-1">RÉPUBLIQUE FRANÇAISE</div>
              <div className="text-xs text-gray-600">Ministère de la Santé et de la Prévention</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-600">Assurance Maladie</div>
            </div>
          </div>
          <div className="mt-4 text-center">
            <h1 className="text-3xl font-bold mb-2">MON BILAN PRÉVENTION</h1>
            <p className="text-lg" style={{ color: bracketData.color }}>
              Plan Personnalisé de Prévention
            </p>
          </div>
        </div>

        <div className="p-8 print:p-6 space-y-6">
          {/* Section 1: Beneficiary Info */}
          <section>
            <h2 className="text-xl font-bold mb-3 pb-2 border-b-2" style={{ borderColor: bracketData.color }}>
              1. Informations bénéficiaire
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-gray-600">Nom et prénom</div>
                <div className="font-semibold">{patient.prenom} {patient.nom.toUpperCase()}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Date de naissance</div>
                <div className="font-semibold">
                  {patient.dateNaissance?.toLocaleDateString('fr-FR')}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Âge</div>
                <div className="font-semibold">{age} ans</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Tranche d'âge</div>
                <div className="font-semibold">{bracketData.label}</div>
              </div>
            </div>
          </section>

          {/* Section 2: Clinical Measures */}
          <section>
            <h2 className="text-xl font-bold mb-3 pb-2 border-b-2" style={{ borderColor: bracketData.color }}>
              2. Mesures cliniques réalisées
            </h2>
            <div className="space-y-2">
              {mesures.paSystolique && mesures.paDiastolique && (
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <span>Pression artérielle</span>
                  <span className="font-semibold">
                    {mesures.paSystolique}/{mesures.paDiastolique} mmHg
                  </span>
                </div>
              )}
              {mesures.poids && mesures.taille && (
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <span>Poids / Taille / IMC</span>
                  <span className="font-semibold">
                    {mesures.poids} kg | {mesures.taille} m | IMC: {mesures.imc}
                  </span>
                </div>
              )}
            </div>
          </section>

          {/* Section 3: Objectives */}
          <section>
            <h2 className="text-xl font-bold mb-3 pb-2 border-b-2" style={{ borderColor: bracketData.color }}>
              3. Mes objectifs de santé
            </h2>
            <div className="space-y-3">
              <div className="p-4 bg-amber-50 border-l-4 border-amber-500 rounded">
                <div className="text-sm text-amber-800 font-semibold mb-1">Objectif prioritaire</div>
                <div className="text-lg font-semibold">{ppp.objectif1}</div>
              </div>
              {ppp.objectif2 && (
                <div className="p-4 bg-violet-50 border-l-4 border-violet-500 rounded">
                  <div className="text-sm text-violet-800 font-semibold mb-1">Objectif secondaire</div>
                  <div className="text-lg font-semibold">{ppp.objectif2}</div>
                </div>
              )}
            </div>
          </section>

          {/* Section 4: Actions */}
          <section>
            <h2 className="text-xl font-bold mb-3 pb-2 border-b-2" style={{ borderColor: bracketData.color }}>
              4. Mes actions concrètes
            </h2>
            <div className="space-y-3">
              {ppp.actions.map((action, i) => (
                <div key={i} className="p-4 border-2 border-gray-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0"
                      style={{ backgroundColor: bracketData.color }}
                    >
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-lg mb-2">{action.action}</div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        {action.quand && (
                          <div>
                            <span className="text-gray-600">Quand :</span>
                            <span className="ml-2 font-medium">{action.quand}</span>
                          </div>
                        )}
                        {action.comment && (
                          <div>
                            <span className="text-gray-600">Comment :</span>
                            <span className="ml-2 font-medium">{action.comment}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: Resources */}
          <section>
            <h2 className="text-xl font-bold mb-3 pb-2 border-b-2" style={{ borderColor: bracketData.color }}>
              5. Ressources pour m'aider
            </h2>
            <div className="space-y-3">
              {priorityAlertes.map((alerte) => {
                const ressources = RESSOURCES[alerte.type];
                if (!ressources) return null;
                return (
                  <div key={alerte.id} className="p-4 bg-blue-50 rounded-lg">
                    <div className="font-semibold mb-2">{alerte.label}</div>
                    <div className="space-y-1 text-sm">
                      {ressources.numeros.map((num, i) => (
                        <div key={i}>
                          📞 <strong>{num.nom}</strong> : {num.tel} ({num.description})
                        </div>
                      ))}
                      {ressources.sites.length > 0 && (
                        <div>🌐 {ressources.sites.join(', ')}</div>
                      )}
                      {ressources.apps.length > 0 && (
                        <div>📱 Applications : {ressources.apps.join(', ')}</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 6: Follow-up */}
          {ppp.suivi && (
            <section>
              <h2 className="text-xl font-bold mb-3 pb-2 border-b-2" style={{ borderColor: bracketData.color }}>
                6. Points de suivi / Dépistages recommandés
              </h2>
              <div className="p-4 bg-gray-50 rounded whitespace-pre-wrap">
                {ppp.suivi}
              </div>
            </section>
          )}

          {/* Section 7: Signatures */}
          <section className="print:break-before-page">
            <h2 className="text-xl font-bold mb-3 pb-2 border-b-2" style={{ borderColor: bracketData.color }}>
              7. Signatures et transmission
            </h2>
            <div className="grid grid-cols-2 gap-6 mb-4">
              <div className="border-2 border-dashed border-gray-300 p-4 rounded h-32">
                <div className="text-sm text-gray-600 mb-2">Signature du bénéficiaire :</div>
              </div>
              <div className="border-2 border-dashed border-gray-300 p-4 rounded h-32">
                <div className="text-sm text-gray-600 mb-2">Signature et cachet du professionnel :</div>
              </div>
            </div>
            <div className="p-4 bg-blue-50 rounded">
              <div className="text-sm font-semibold mb-2">Transmission au médecin traitant :</div>
              <div className="space-y-1 text-sm">
                {ppp.transmission.mssante && <div>✓ MSSanté</div>}
                {ppp.transmission.dmp && <div>✓ Dossier Médical Partagé</div>}
                {ppp.transmission.patient && <div>✓ Remis au patient</div>}
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="border-t-2 p-6 print:p-4 bg-gray-50 text-sm text-gray-600">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div><strong>Date du bilan :</strong> {ppp.dateCreation.toLocaleDateString('fr-FR')}</div>
              <div><strong>Code acte :</strong> RDP</div>
              <div><strong>Rémunération :</strong> 30€</div>
            </div>
            <div className="text-right">
              <QRCodeSVG 
                value={`https://monbilanprevention.fr/ppp/${Date.now()}`}
                size={80}
                className="print:w-16 print:h-16"
              />
              <div className="text-xs mt-1">Scannez pour accéder aux ressources</div>
            </div>
          </div>
          <div className="text-xs border-t pt-4">
            <p>
              Document généré dans le cadre du dispositif "Mon Bilan Prévention" (Ministère de la Santé).
              Ce bilan ne peut être réalisé qu'une fois par tranche d'âge.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
