
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRecipeInformation } from '../services/spoonacularService';
import { Recipe, Step } from '../types';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { ArrowRightIcon, ChevronLeftIcon, VolumeUpIcon } from '../components/Icons';
import { generateSpeech } from '../services/geminiService';
import { playAudio } from '../utils/audio';

const CookModePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    const fetchRecipe = async () => {
      if (id) {
        setLoading(true);
        const data = await getRecipeInformation(Number(id));
        setRecipe(data);
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [id]);
  
  const steps = recipe?.analyzedInstructions[0]?.steps || [];
  const step: Step | undefined = steps[currentStep];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };
  
  const handleSpeak = async () => {
    if (!step || isSpeaking) return;
    setIsSpeaking(true);
    const audioB64 = await generateSpeech(step.step);
    if (audioB64) {
        await playAudio(audioB64);
    }
    setIsSpeaking(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <LoadingSpinner />
      </div>
    );
  }

  if (!recipe || !step || steps.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
        <h2 className="text-2xl mb-4">Cooking instructions not available.</h2>
        <button onClick={() => navigate(-1)} className="bg-brand-green text-white font-bold py-2 px-4 rounded-lg">Go Back</button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-white p-4 md:p-8">
      <header className="flex justify-between items-center mb-4">
        <button onClick={() => navigate(`/recipe/${id}`)} className="flex items-center gap-1 text-lg font-semibold hover:text-brand-green transition-colors">
            <ChevronLeftIcon className="w-6 h-6"/>
            <span>Exit Cooking</span>
        </button>
        <div className="text-right">
            <h1 className="text-xl font-bold truncate">{recipe.title}</h1>
            <p className="text-gray-400">Step {currentStep + 1} of {steps.length}</p>
        </div>
      </header>

      <div className="w-full bg-gray-700 rounded-full h-2.5 mb-8">
        <div className="bg-brand-green h-2.5 rounded-full" style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}></div>
      </div>
      
      <main className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="flex items-center gap-4 max-w-4xl">
            <p className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
                {step.step}
            </p>
             <button
                onClick={handleSpeak}
                disabled={isSpeaking}
                className="flex-shrink-0 bg-gray-700 p-3 rounded-full hover:bg-gray-600 transition-colors disabled:opacity-50 self-start"
                aria-label="Read step aloud"
            >
                {isSpeaking ? (
                    <div className="animate-pulse h-6 w-6 rounded-full bg-brand-green"></div>
                ) : (
                    <VolumeUpIcon className="w-6 h-6" />
                )}
            </button>
        </div>

        {step.length && (
          <div className="mt-8 text-2xl bg-gray-800 border border-gray-600 rounded-lg px-6 py-3">
             Timer: <span className="font-bold text-brand-orange">{step.length.number} {step.length.unit}</span>
          </div>
        )}
      </main>
      
      <footer className="flex justify-between items-center mt-8">
        <button onClick={prevStep} disabled={currentStep === 0} className="bg-gray-700 font-bold py-3 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors hover:bg-gray-600">
          <ChevronLeftIcon className="w-6 h-6"/>
          Previous
        </button>
        <button onClick={nextStep} disabled={currentStep === steps.length - 1} className="bg-brand-green font-bold py-3 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors hover:bg-brand-green/90">
          Next
          <ArrowRightIcon className="w-6 h-6"/>
        </button>
      </footer>
    </div>
  );
};

export default CookModePage;