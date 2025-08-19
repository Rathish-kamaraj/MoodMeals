'use client';

import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent } from '@/components/ui/card';

interface ContextInputsProps {
  weather: string;
  setWeather: (weather: string) => void;
  externalFactors: string;
  setExternalFactors: (factors: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const weatherOptions = ["Sunny", "Cloudy", "Rainy", "Snowy", "Windy"];
const healthFactorOptions = ["I have a cold", "I'm on a diet", "I have a headache", "Feeling great", "Just finished a workout"];

export default function ContextInputs({ weather, setWeather, externalFactors, setExternalFactors, onSubmit, isLoading }: ContextInputsProps) {
  return (
    <div className="w-full max-w-md space-y-6 animate-in fade-in-0 slide-in-from-bottom-10 duration-500">
      <div className="space-y-2">
        <Label className="text-lg font-semibold">What's the weather like?</Label>
        <p className="text-sm text-muted-foreground">Let us know the weather to tailor your suggestions.</p>
        <RadioGroup
          value={weather}
          onValueChange={setWeather}
          className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2"
          disabled={isLoading}
        >
          {weatherOptions.map((option) => (
            <Card key={option} className={`cursor-pointer transition-colors ${weather === option ? 'ring-2 ring-primary bg-primary/10' : 'hover:bg-muted/50'}`}>
              <CardContent className="p-0">
                <Label className="flex items-center gap-2 cursor-pointer p-3">
                  <RadioGroupItem value={option} id={`weather-${option}`} className="sr-only" />
                  <span>{option}</span>
                </Label>
              </CardContent>
            </Card>
          ))}
        </RadioGroup>
      </div>
      <div className="space-y-2">
        <Label className="text-lg font-semibold">Any other factors?</Label>
        <p className="text-sm text-muted-foreground">Tell us anything else that might affect your mood.</p>
        <RadioGroup
          value={externalFactors}
          onValueChange={setExternalFactors}
          className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2"
          disabled={isLoading}
        >
          {healthFactorOptions.map((option) => (
            <Card key={option} className={`cursor-pointer transition-colors ${externalFactors === option ? 'ring-2 ring-primary bg-primary/10' : 'hover:bg-muted/50'}`}>
              <CardContent className="p-0">
                <Label className="flex items-center gap-2 cursor-pointer p-3">
                  <RadioGroupItem value={option} id={`factor-${option}`} className="sr-only" />
                  <span>{option}</span>
                </Label>
              </CardContent>
            </Card>
          ))}
        </RadioGroup>
      </div>
      <Button onClick={onSubmit} disabled={isLoading} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" size="lg">
        {isLoading ? (
            <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating Your Vibe...
            </>
        ) : (
            'Get Vibe'
        )}
      </Button>
    </div>
  );
}
