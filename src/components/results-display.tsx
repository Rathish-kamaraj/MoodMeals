
"use client";

import { Utensils, Music, Sparkles, ArrowUpRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import type { CulinaryCompanionOutput } from '@/ai/flows/culinary-companion';
import type { MusicRecommendationOutput } from '@/ai/flows/music-genie';
import type { AffirmationAlchemistOutput } from '@/ai/flows/affirmation-alchemist';
import type { Mood } from './mood-selector';

interface ResultsDisplayProps {
  results: {
    meal: CulinaryCompanionOutput;
    music: MusicRecommendationOutput;
    affirmation: AffirmationAlchemistOutput;
  };
  selectedMood: Mood | null;
}

export default function ResultsDisplay({ results, selectedMood }: ResultsDisplayProps) {

  return (
    <section className="w-full max-w-4xl animate-in fade-in-0 slide-in-from-bottom-10 duration-500">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl sm:text-3xl font-bold font-headline">
          Your <span className="text-primary">{selectedMood}</span> Vibe
        </h2>
      </div>

      <Tabs defaultValue="meals" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-primary/10">
          <TabsTrigger value="meals" className="flex gap-2"><Utensils /> Meals</TabsTrigger>
          <TabsTrigger value="music" className="flex gap-2"><Music /> Music</TabsTrigger>
          <TabsTrigger value="affirmation" className="flex gap-2"><Sparkles /> Affirmation</TabsTrigger>
        </TabsList>

        <TabsContent value="meals" className="mt-6">
           <Carousel className="w-full">
            <CarouselContent>
                {results.meal.mealSuggestions.map((suggestion, index) => (
                    <CarouselItem key={index}>
                        <ResultCard
                          icon={<Utensils className="text-primary h-6 w-6" />}
                          title={suggestion.mealName}
                          url={suggestion.recipeLink}
                        >
                          <p className="text-muted-foreground">{suggestion.mealDescription}</p>
                        </ResultCard>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="ml-12" />
            <CarouselNext className="mr-12" />
          </Carousel>
        </TabsContent>

        <TabsContent value="music" className="mt-6">
            <ResultCard
                icon={<Music className="text-accent h-6 w-6" />}
                title="Your Mood-Matching Playlist"
                url={results.music.playlistUrl}
            >
                <p className="text-muted-foreground">{results.music.playlistDescription}</p>
            </ResultCard>
        </TabsContent>

        <TabsContent value="affirmation" className="mt-6">
            <ResultCard
                icon={<Sparkles className="text-yellow-400 h-6 w-6" />}
                title="Your Daily Dose of Positivity"
            >
                <p className="text-muted-foreground text-lg">{results.affirmation.affirmation}</p>
            </ResultCard>
        </TabsContent>
      </Tabs>
    </section>
  );
}

const ResultCard = ({ icon, title, url, children }: { icon: React.ReactNode; title: string; url?: string | null; children: React.ReactNode; }) => {
  const CardComponent = url ? 'a' : 'div';
  const cardProps = url
    ? {
        href: url,
        target: '_blank',
        rel: 'noopener noreferrer',
        className: 'block hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1 transition-all duration-300',
      }
    : {};

  return (
    <CardComponent {...cardProps}>
      <Card className="flex flex-col bg-card/80 backdrop-blur-sm h-full min-h-[200px] shadow-lg">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
          {icon}
          <CardTitle className="text-xl font-headline">{title}</CardTitle>
          {url && <ArrowUpRight className="h-4 w-4 text-muted-foreground ml-auto" />}
        </CardHeader>
        <CardContent className="flex-grow">
          {children}
        </CardContent>
        {url && (
            <CardFooter>
                <CardDescription className="text-xs">
                    Click to open recipe in a new tab
                </CardDescription>
            </CardFooter>
        )}
      </Card>
    </CardComponent>
  );
};
