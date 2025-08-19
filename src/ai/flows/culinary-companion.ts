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
  mealSuggestions: z.array(z.object({
    mealName: z.string().describe('The name of the meal.'),
    mealDescription: z.string().describe('A short description of the meal.'),
    recipeLink: z.string().optional().describe('A URL to search for the recipe on a recipe book website.'),
  })).describe('A list of three meal suggestions that complement the user provided mood.')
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

  Suggest three different meals that are appropriate for the user's current situation. For each meal, provide a name, and a short description.
  For the recipeLink, you must provide a search URL on recipebooks.com to find a recipe for the meal. For example, if the meal is "Chicken Soup", the recipeLink should be "https://www.recipebooks.com/search?q=Chicken+Soup+recipe".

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
