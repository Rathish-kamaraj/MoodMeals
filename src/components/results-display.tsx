"use client";

import { Music, Utensils, Sparkles, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from "@/hooks/use-toast";
import type { AffirmationAlchemistOutput } from '@/ai/flows/affirmation-alchemist';
import type { CulinaryCompanionOutput } from '@/ai/flows/culinary-companion';
import type { MusicRecommendationOutput } from '@/ai/flows/music-genie';
import type { Mood } from './mood-selector';

interface ResultsDisplayProps {
  results: {
    affirmation: AffirmationAlchemistOutput;
    meal: CulinaryCompanionOutput;
    music: MusicRecommendationOutput;
  };
  selectedMood: Mood | null;
}

export default function ResultsDisplay({ results, selectedMood }: ResultsDisplayProps) {
  const { toast } = useToast();

  const handleShare = () => {
    if (!selectedMood || !results) return;

    const shareText = `Feeling ${selectedMood}, and VibeVerse suggested:\n\n🎵 Music: ${results.music.playlistDescription}\n🍴 Meal: ${results.meal.mealSuggestion}\n✨ Vibe: "${results.affirmation.affirmation}"\n\nCheck out VibeVerse!`;
    
    if (navigator.share) {
      navigator.share({
        title: 'My VibeVerse Recommendation',
        text: shareText,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(shareText).then(() => {
        toast({
          title: "Copied to clipboard!",
          description: "You can now share your vibe.",
        });
      });
    }
  };

  return (
    <section className="w-full animate-in fade-in-0 slide-in-from-bottom-10 duration-500">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl sm:text-3xl font-bold font-headline">
          Your <span className="text-primary">{selectedMood}</span> Vibe
        </h2>
        <Button onClick={handleShare} variant="outline" size="sm">
          <Share2 className="mr-2 h-4 w-4" />
          Share
        </Button>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        <ResultCard 
          icon={<Music className="text-accent h-6 w-6" />} 
          title="Music Genie"
          footer={
            <Button asChild className="w-full bg-accent hover:bg-accent/90">
              <a href={results.music.playlistUrl} target="_blank" rel="noopener noreferrer">
                Listen Now
              </a>
            </Button>
          }
        >
          <p className="text-muted-foreground">{results.music.playlistDescription}</p>
        </ResultCard>

        <ResultCard 
          icon={<Utensils className="text-primary h-6 w-6" />} 
          title="Culinary Companion"
          footer={
            results.meal.recipeLink ? (
              <Button asChild className="w-full">
                <a href={results.meal.recipeLink} target="_blank" rel="noopener noreferrer">
                  Get Recipe
                </a>
              </Button>
            ) : null
          }
        >
          <p className="text-muted-foreground">{results.meal.mealSuggestion}</p>
        </ResultCard>
        
        <ResultCard 
          icon={<Sparkles className="text-yellow-400 h-6 w-6" />} 
          title="Affirmation Alchemist"
        >
          <blockquote className="border-l-2 border-primary pl-4 italic text-foreground/90">
            {results.affirmation.affirmation}
          </blockquote>
        </ResultCard>
      </div>
    </section>
  );
}

const ResultCard = ({ icon, title, children, footer }: { icon: React.ReactNode; title: string; children: React.ReactNode; footer?: React.ReactNode | null }) => (
  <Card className="flex flex-col bg-card/80 backdrop-blur-sm">
    <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
      {icon}
      <CardTitle className="text-xl font-headline">{title}</CardTitle>
    </CardHeader>
    <CardContent className="flex-grow">
      {children}
    </CardContent>
    {footer && <CardFooter className="pt-0">{footer}</CardFooter>}
  </Card>
);
