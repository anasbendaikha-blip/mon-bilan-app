import { useAppStore } from '@/store/useAppStore';
import { AgeSelection } from '@/app/components/AgeSelection';
import { PatientForm } from '@/app/components/PatientForm';
import { ModeSelection } from '@/app/components/ModeSelection';
import { FlashQuestionnaire } from '@/app/components/FlashQuestionnaire';
import { ConsultationScreen } from '@/app/components/consultation/ConsultationScreen';
import { PPPDocument } from '@/app/components/PPPDocument';

export default function App() {
  const { currentStep } = useAppStore();

  return (
    <>
      {currentStep === 'age' && <AgeSelection />}
      {currentStep === 'patient' && <PatientForm />}
      {currentStep === 'mode' && <ModeSelection />}
      {currentStep === 'questionnaire' && <FlashQuestionnaire />}
      {currentStep === 'consultation' && <ConsultationScreen />}
      {currentStep === 'ppp' && <PPPDocument />}
    </>
  );
}
