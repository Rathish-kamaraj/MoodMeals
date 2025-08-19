"use client";

import { useState } from 'react';
import { useToast } from "@/hooks/use-toast";
import type { AffirmationAlchemistOutput } from '@/ai/flows/affirmation-alchemist';
import { generateAffirmation } from '@/ai/flows/affirmation-alchemist';
import type { CulinaryCompanionOutput } from '@/ai/flows/culinary-companion';
import { culinaryCompanion } from '@/ai/flows/culinary-companion';
import type { MusicRecommendationOutput } from '@/ai/flows/music-genie';
import { getMusicRecommendation } from '@/ai/flows/music-genie';
import MoodSelector, { type Mood } from '@/components/mood-selector';
import ResultsDisplay from '@/components/results-display';
import LoadingSkeletons from '@/components/loading-skeletons';

export type Results = {
  affirmation: AffirmationAlchemistOutput;
  meal: CulinaryCompanionOutput;
  music: MusicRecommendationOutput;
};

export default function Home() {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [results, setResults] = useState<Results | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleMoodSelect = async (mood: Mood) => {
    setSelectedMood(mood);
    setIsLoading(true);
    setResults(null);

    try {
      const [affirmation, meal, music] = await Promise.all([
        generateAffirmation({ mood }),
        culinaryCompanion({ mood }),
        getMusicRecommendation({ mood }),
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

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground p-4 sm:p-6 md:p-8">
      <main className="w-full max-w-4xl mx-auto flex flex-col items-center gap-8 md:gap-12">
        <header className="text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-headline bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
            Mood Meals
          </h1>
          <p className="mt-2 text-lg sm:text-xl text-muted-foreground">
            How are you feeling today? Select a mood to change your vibe.
          </p>
        </header>
        
        <MoodSelector onMoodSelect={handleMoodSelect} selectedMood={selectedMood} />

        {isLoading && <LoadingSkeletons />}
        {results && !isLoading && <ResultsDisplay results={results} selectedMood={selectedMood} />}
      </main>
      <footer className="mt-12 text-center text-muted-foreground text-sm">
        <p>Powered by Firebase & GenAI. Instantly transform your mood.</p>
      </footer>
    </div>
  );
}
