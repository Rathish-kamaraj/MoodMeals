'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

interface ContextInputsProps {
  weather: string;
  setWeather: (weather: string) => void;
  externalFactors: string;
  setExternalFactors: (factors: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export default function ContextInputs({ weather, setWeather, externalFactors, setExternalFactors, onSubmit, isLoading }: ContextInputsProps) {
  return (
    <div className="w-full max-w-md space-y-6 animate-in fade-in-0 slide-in-from-bottom-10 duration-500">
      <div className="space-y-2">
        <Label htmlFor="weather" className="text-lg font-semibold">What's the weather like?</Label>
        <p className="text-sm text-muted-foreground">Let us know the weather to tailor your meal suggestion.</p>
        <Input 
          id="weather"
          placeholder="e.g., Sunny, Cold, Rainy"
          value={weather}
          onChange={(e) => setWeather(e.target.value)}
          disabled={isLoading}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="external-factors" className="text-lg font-semibold">Any other factors?</Label>
        <p className="text-sm text-muted-foreground">Tell us anything else that might affect your cravings.</p>
        <Textarea
          id="external-factors"
          placeholder="e.g., I have a cold, I'm celebrating, just finished a workout..."
          value={externalFactors}
          onChange={(e) => setExternalFactors(e.target.value)}
          disabled={isLoading}
        />
      </div>
      <Button onClick={onSubmit} disabled={isLoading} className="w-full" size="lg">
        {isLoading ? (
            <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Getting your vibe...
            </>
        ) : (
            'Get Vibe'
        )}
      </Button>
    </div>
  );
}
