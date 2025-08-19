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
    recipeLink: z.string().optional().describe('A direct URL to a recipe for the meal on a popular recipe website.'),
  })).describe('A list of three meal suggestions that complement the user provided mood.')
});
export type CulinaryCompanionOutput = z.infer<typeof CulinaryCompanionOutputSchema>;

export async function culinaryCompanion(input: CulinaryCompanionInput): Promise<CulinaryCompanionOutput> {
  return culinaryCompanionFlow(input);
}

const findRecipeTool = ai.defineTool(
    {
        name: 'findRecipe',
        description: 'Find a recipe on allrecipes.com',
        inputSchema: z.object({
            query: z.string().describe('The search query for the recipe.'),
        }),
        outputSchema: z.object({
            url: z.string().describe('The URL of the recipe search results page.'),
        }),
    },
    async (input) => {
        return {
            url: `https://www.allrecipes.com/search?q=${encodeURIComponent(input.query)}`
        };
    }
);

const prompt = ai.definePrompt({
  name: 'culinaryCompanionPrompt',
  input: {schema: CulinaryCompanionInputSchema},
  output: {schema: CulinaryCompanionOutputSchema},
  tools: [findRecipeTool],
  prompt: `You are a culinary expert who provides meal suggestions based on the user's mood, the weather, and other factors.

  Suggest three different meals that are appropriate for the user's current situation. For each meal, provide a name, and a short description.
  For each meal suggestion, use the findRecipe tool to generate a search link for a recipe.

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
