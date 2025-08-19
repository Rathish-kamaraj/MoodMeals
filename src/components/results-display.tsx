
"use client";

import { Utensils, Share2, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { useToast } from "@/hooks/use-toast";
import type { CulinaryCompanionOutput } from '@/ai/flows/culinary-companion';
import type { Mood } from './mood-selector';

interface ResultsDisplayProps {
  results: {
    meal: CulinaryCompanionOutput;
  };
  selectedMood: Mood | null;
}

export default function ResultsDisplay({ results, selectedMood }: ResultsDisplayProps) {
  const { toast } = useToast();

  const handleShare = async () => {
    if (!selectedMood || !results.meal.mealSuggestions.length) return;

    const shareText = `Feeling ${selectedMood}, and Mood Meals suggested:\n\n${results.meal.mealSuggestions.map(s => `🍴 ${s.mealName}`).join('\n')}\n\nCheck out Mood Meals!`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Mood Meals Recommendation',
          text: shareText,
          url: window.location.href,
        })
      } catch (error) {
        console.error("Sharing failed:", error);
        toast({
          title: "Could not share",
          description: "Sharing was cancelled or is not supported.",
          variant: "destructive",
        });
      }
    } else {
      navigator.clipboard.writeText(shareText).then(() => {
        toast({
          title: "Copied to clipboard!",
          description: "You can now share your meal suggestion.",
        });
      });
    }
  };

  return (
    <section className="w-full max-w-4xl animate-in fade-in-0 slide-in-from-bottom-10 duration-500">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl sm:text-3xl font-bold font-headline">
          Your <span className="text-primary">{selectedMood}</span> Meal Ideas
        </h2>
        <Button onClick={handleShare} variant="outline" size="sm">
          <Share2 className="mr-2 h-4 w-4" />
          Share
        </Button>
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
        <CarouselPrevious />
        <CarouselNext />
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
        className: 'hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1 transition-all',
      }
    : {};

  return (
    <CardComponent {...cardProps}>
      <Card className="flex flex-col bg-card/80 backdrop-blur-sm h-full min-h-[150px]">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
          {icon}
          <CardTitle className="text-xl font-headline">{title}</CardTitle>
          {url && <ArrowUpRight className="h-4 w-4 text-muted-foreground" />}
        </CardHeader>
        <CardContent className="flex-grow">
          {children}
        </CardContent>
        {url && (
            <CardFooter>
                <CardDescription className="text-xs">
                    Click to open in a new tab
                </CardDescription>
            </CardFooter>
        )}
      </Card>
    </CardComponent>
  );
};
