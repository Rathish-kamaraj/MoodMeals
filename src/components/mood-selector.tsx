import { Smile, Frown, BrainCircuit, Meh, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export type Mood = 'Happy' | 'Sad' | 'Stressed' | 'Bored' | 'Energetic';

const moods: { name: Mood; icon: React.ReactNode; color: string }[] = [
  { name: 'Happy', icon: <Smile className="w-12 h-12" />, color: 'text-yellow-400' },
  { name: 'Sad', icon: <Frown className="w-12 h-12" />, color: 'text-blue-400' },
  { name: 'Stressed', icon: <BrainCircuit className="w-12 h-12" />, color: 'text-red-400' },
  { name: 'Bored', icon: <Meh className="w-12 h-12" />, color: 'text-gray-400' },
  { name: 'Energetic', icon: <Zap className="w-12 h-12" />, color: 'text-green-400' },
];

interface MoodSelectorProps {
  selectedMood: Mood | null;
  onMoodSelect: (mood: Mood) => void;
}

export default function MoodSelector({ selectedMood, onMoodSelect }: MoodSelectorProps) {
  return (
    <section className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {moods.map((mood) => (
          <Card
            key={mood.name}
            onClick={() => onMoodSelect(mood.name)}
            className={`cursor-pointer transition-all duration-300 ease-in-out hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-2 ${selectedMood === mood.name ? 'ring-2 ring-primary scale-105 shadow-lg shadow-primary/30' : 'ring-0'}`}
          >
            <CardContent className="flex flex-col items-center justify-center p-6 gap-4">
              <div className={mood.color}>{mood.icon}</div>
              <span className="font-semibold text-lg text-center">{mood.name}</span>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
