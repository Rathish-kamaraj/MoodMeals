"use client";

import { useState } from 'react';
import { useToast } from "@/hooks/use-toast";
import type { AffirmationAlchemistOutput } from '@/ai/flows/affirmation-alchemist';
import { generateAffirmation } from '@/ai/flows/affirmation-alchemist';
import type { CulinaryCompanionInput, CulinaryCompanionOutput } from '@/ai/flows/culinary-companion';
import { culinaryCompanion } from '@/ai/flows/culinary-companion';
import type { MusicRecommendationOutput } from '@/ai/flows/music-genie';
import { getMusicRecommendation } from '@/ai/flows/music-genie';
import MoodSelector, { type Mood } from '@/components/mood-selector';
import ResultsDisplay from '@/components/results-display';
import LoadingSkeletons from '@/components/loading-skeletons';
import ContextInputs from '@/components/context-inputs';
import { Button } from '@/components/ui/button';

export type Results = {
  affirmation: AffirmationAlchemistOutput;
  meal: CulinaryCompanionOutput;
  music: MusicRecommendationOutput;
};

export default function Home() {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [weather, setWeather] = useState('');
  const [externalFactors, setExternalFactors] = useState('');
  const [results, setResults] = useState<Results | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleMoodSelect = (mood: Mood) => {
    setSelectedMood(mood);
    setResults(null); 
  };
  
  const getSuggestions = async () => {
    if (!selectedMood) return;

    setIsLoading(true);
    setResults(null);

    try {
      const culinaryInput: CulinaryCompanionInput = { 
        mood: selectedMood,
        weather: weather || undefined,
        externalFactors: externalFactors || undefined,
      };

      const [affirmation, meal, music] = await Promise.all([
        generateAffirmation({ mood: selectedMood }),
        culinaryCompanion(culinaryInput),
        getMusicRecommendation({ mood: selectedMood }),
      ]);
      setResults({ affirmation, meal, music });
    } catch (error) {
      console.error("Error fetching AI recommendations:", error);
      toast({
        title: "Oh no! Something went wrong.",
        description: "We couldn't generate recommendations for you. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const resetSelection = () => {
    setSelectedMood(null);
    setResults(null);
    setWeather('');
    setExternalFactors('');
    setIsLoading(false);
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground p-4 sm:p-6 md:p-8">
      <main className="w-full max-w-4xl mx-auto flex flex-col items-center gap-8 md:gap-12">
        <header className="text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-headline bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
            VibeVerse
          </h1>
          <p className="mt-2 text-lg sm:text-xl text-muted-foreground">
            How are you feeling today? Select a mood to change your vibe.
          </p>
        </header>
        
        {!selectedMood ? (
            <MoodSelector onMoodSelect={handleMoodSelect} selectedMood={selectedMood} />
        ) : (
            <div className="w-full flex flex-col items-center gap-8 animate-in fade-in-0 duration-500">
                <div className="text-center">
                    <p className="text-lg">You're feeling <span className="font-bold text-primary">{selectedMood}</span>.</p>
                    <Button variant="link" onClick={resetSelection}>
                        (Choose a different mood)
                    </Button>
                </div>

                <ContextInputs
                    weather={weather}
                    setWeather={setWeather}
                    externalFactors={externalFactors}
                    setExternalFactors={setExternalFactors}
                    onSubmit={getSuggestions}
                    isLoading={isLoading}
                />
            </div>
        )}

        {isLoading && <LoadingSkeletons />}
        {results && !isLoading && <ResultsDisplay results={results} selectedMood={selectedMood} />}
      </main>
      <footer className="mt-12 text-center text-muted-foreground text-sm">
        <p>Powered by Firebase & GenAI. Instantly transform your mood.</p>
      </footer>
    </div>
  );
}
