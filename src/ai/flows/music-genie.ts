'use server';

/**
 * @fileOverview An AI agent that recommends music playlists based on the user's mood.
 *
 * - getMusicRecommendation - A function that handles the music recommendation process.
 * - MusicRecommendationInput - The input type for the getMusicRecommendation function.
 * - MusicRecommendationOutput - The return type for the getMusicRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MusicRecommendationInputSchema = z.object({
  mood: z
    .string()
    .describe("The user's current mood (e.g., Happy, Sad, Stressed, Bored, Energetic)."),
});
export type MusicRecommendationInput = z.infer<typeof MusicRecommendationInputSchema>;

const MusicRecommendationOutputSchema = z.object({
  playlistDescription: z
    .string()
    .describe('A description of the recommended music playlist for the given mood.'),
  playlistUrl: z.string().describe('A URL to a curated music playlist on Spotify or YouTube.'),
});
export type MusicRecommendationOutput = z.infer<typeof MusicRecommendationOutputSchema>;

export async function getMusicRecommendation(
  input: MusicRecommendationInput
): Promise<MusicRecommendationOutput> {
  return musicRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'musicRecommendationPrompt',
  input: {schema: MusicRecommendationInputSchema},
  output: {schema: MusicRecommendationOutputSchema},
  prompt: `You are a music expert who recommends playlists based on people's moods.

  Given the user's mood, provide a description of a playlist that matches that mood, and a link to a playlist on either Spotify or YouTube.

  Mood: {{{mood}}}
  `,
});

const musicRecommendationFlow = ai.defineFlow(
  {
    name: 'musicRecommendationFlow',
    inputSchema: MusicRecommendationInputSchema,
    outputSchema: MusicRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
