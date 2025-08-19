'use server';

/**
 * @fileOverview AI-Driven Meal Suggestions based on user mood.
 *
 * - culinaryCompanion - A function that suggests meal based on mood.
 * - CulinaryCompanionInput - The input type for the culinaryCompanion function.
 * - CulinaryCompanionOutput - The return type for the culinaryCompanion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CulinaryCompanionInputSchema = z.object({
  mood: z
    .string()
    .describe("The user's current mood (e.g., Happy, Sad, Stressed, Bored, Energetic)."),
  weather: z.string().optional().describe("The current weather conditions (e.g., Sunny, Rainy, Cold)."),
  externalFactors: z.string().optional().describe("Any other external factors or preferences (e.g., 'I have a cold', 'I'm celebrating a promotion')."),
});
export type CulinaryCompanionInput = z.infer<typeof CulinaryCompanionInputSchema>;

const CulinaryCompanionOutputSchema = z.object({
  mealSuggestion: z.string().describe('A meal suggestion that complements the user provided mood.'),
  recipeLink: z.string().optional().describe('A link to the recipe for the suggested meal, if available.'),
});
export type CulinaryCompanionOutput = z.infer<typeof CulinaryCompanionOutputSchema>;

export async function culinaryCompanion(input: CulinaryCompanionInput): Promise<CulinaryCompanionOutput> {
  return culinaryCompanionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'culinaryCompanionPrompt',
  input: {schema: CulinaryCompanionInputSchema},
  output: {schema: CulinaryCompanionOutputSchema},
  prompt: `You are a culinary expert who provides meal suggestions based on the user's mood, the weather, and other factors.

  Suggest a meal that is appropriate for the user's current mood and situation. Consider the weather and any other context provided.

  Mood: {{{mood}}}
  {{#if weather}}Weather: {{{weather}}}{{/if}}
  {{#if externalFactors}}Other Factors: {{{externalFactors}}}{{/if}}
  `,
});

const culinaryCompanionFlow = ai.defineFlow(
  {
    name: 'culinaryCompanionFlow',
    inputSchema: CulinaryCompanionInputSchema,
    outputSchema: CulinaryCompanionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
