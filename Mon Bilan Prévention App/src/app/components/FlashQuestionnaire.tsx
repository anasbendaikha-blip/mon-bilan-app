import { useState, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { QUESTIONS_FLASH } from '@/data/constants';
import { Button } from '@/app/components/ui/button';
import { Progress } from '@/app/components/ui/progress';
import { ArrowLeft, Check, X, HelpCircle } from 'lucide-react';

export function FlashQuestionnaire() {
  const { 
    ageBracket, 
    patient, 
    questionsAnswers, 
    setQuestionAnswer, 
    setCurrentStep,
    startTimer,
    addAlerte,
  } = useAppStore();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const age = patient.dateNaissance 
    ? new Date().getFullYear() - patient.dateNaissance.getFullYear()
    : 0;

  const filteredQuestions = QUESTIONS_FLASH.filter(
    (q) => q.ageMin === null || age >= q.ageMin
  );

  const currentQuestion = filteredQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / filteredQuestions.length) * 100;

  const handleAnswer = (answer: 'oui' | 'non' | 'ne-sait-pas') => {
    if (!currentQuestion) return;

    setQuestionAnswer(currentQuestion.id, answer);

    // Generate alert if answer is "oui" (except for alimentation which is reversed)
    if (answer === 'oui' && currentQuestion.id !== 'alimentation') {
      addAlerte({
        id: `alerte-${currentQuestion.id}-${Date.now()}`,
        type: currentQuestion.alertType,
        label: currentQuestion.category,
        source: 'questionnaire',
      });
    } else if (answer === 'non' && currentQuestion.id === 'alimentation') {
      addAlerte({
        id: `alerte-${currentQuestion.id}-${Date.now()}`,
        type: currentQuestion.alertType,
        label: 'Alimentation insuffisante',
        source: 'questionnaire',
      });
    }

    // Move to next question or finish
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Questionnaire complete, start consultation
      startTimer();
      setCurrentStep('consultation');
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    } else {
      setCurrentStep('mode');
    }
  };

  if (!currentQuestion) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <Button
          variant="ghost"
          onClick={handleBack}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {currentQuestionIndex === 0 ? 'Retour au choix' : 'Question précédente'}
        </Button>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">
                Question {currentQuestionIndex + 1} sur {filteredQuestions.length}
              </span>
              <span className="text-sm font-semibold text-blue-600">
                {Math.round(progress)}%
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <div className="text-center mb-12">
            <div className="text-6xl mb-6">{currentQuestion.icon}</div>
            <h2 className="text-3xl font-semibold mb-4">
              {currentQuestion.question}
            </h2>
            <p className="text-gray-500">
              Catégorie : {currentQuestion.category}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <Button
              onClick={() => handleAnswer('oui')}
              className="h-20 text-xl bg-emerald-500 hover:bg-emerald-600"
            >
              <Check className="w-6 h-6 mr-3" />
              Oui
            </Button>
            
            <Button
              onClick={() => handleAnswer('non')}
              className="h-20 text-xl bg-red-500 hover:bg-red-600"
            >
              <X className="w-6 h-6 mr-3" />
              Non
            </Button>
            
            <Button
              onClick={() => handleAnswer('ne-sait-pas')}
              variant="outline"
              className="h-20 text-xl"
            >
              <HelpCircle className="w-6 h-6 mr-3" />
              Ne sait pas
            </Button>
          </div>

          <div className="mt-8 text-center text-sm text-gray-500">
            💡 Tip : Le patient peut répondre directement sur la tablette
          </div>
        </div>
      </div>
    </div>
  );
}
