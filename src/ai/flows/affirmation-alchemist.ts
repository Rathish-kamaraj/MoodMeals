'use server';

/**
 * @fileOverview Generates personalized motivational quotes and compliments based on user mood.
 *
 * - generateAffirmation - A function that generates personalized affirmations.
 * - AffirmationAlchemistInput - The input type for the generateAffirmation function.
 * - AffirmationAlchemistOutput - The return type for the generateAffirmation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AffirmationAlchemistInputSchema = z.object({
  mood: z
    .string()
    .describe("The user's current mood (e.g., Happy, Sad, Stressed, Bored, Energetic)."),
});
export type AffirmationAlchemistInput = z.infer<typeof AffirmationAlchemistInputSchema>;

const AffirmationAlchemistOutputSchema = z.object({
  affirmation: z.string().describe('A personalized motivational quote or compliment.'),
});
export type AffirmationAlchemistOutput = z.infer<typeof AffirmationAlchemistOutputSchema>;

export async function generateAffirmation(input: AffirmationAlchemistInput): Promise<AffirmationAlchemistOutput> {
  return affirmationAlchemistFlow(input);
}

const prompt = ai.definePrompt({
  name: 'affirmationAlchemistPrompt',
  input: {schema: AffirmationAlchemistInputSchema},
  output: {schema: AffirmationAlchemistOutputSchema},
  prompt: `You are a positivity expert. Generate a motivational quote or compliment tailored to the user's current mood.

  Mood: {{{mood}}}

  Affirmation: `,
});

const affirmationAlchemistFlow = ai.defineFlow(
  {
    name: 'affirmationAlchemistFlow',
    inputSchema: AffirmationAlchemistInputSchema,
    outputSchema: AffirmationAlchemistOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
