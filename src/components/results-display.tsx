
"use client";

import { Utensils, ArrowUpRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import type { CulinaryCompanionOutput } from '@/ai/flows/culinary-companion';
import type { Mood } from './mood-selector';

interface ResultsDisplayProps {
  results: {
    meal: CulinaryCompanionOutput;
  };
  selectedMood: Mood | null;
}

export default function ResultsDisplay({ results, selectedMood }: ResultsDisplayProps) {

  return (
    <section className="w-full max-w-4xl animate-in fade-in-0 slide-in-from-bottom-10 duration-500">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl sm:text-3xl font-bold font-headline">
          Your <span className="text-primary">{selectedMood}</span> Meal Ideas
        </h2>
      </div>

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
