'use server';

/**
 * @fileOverview An AI agent that extracts game details.
 *
 * - extractGameDetails - A function that handles the game detail extraction process.
 * - ExtractGameDetailsInput - The input type for the extractGameDetails function.
 * - ExtractGameDetailsOutput - The return type for the extractGameDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractGameDetailsInputSchema = z.object({
  gameName: z.string().describe('The name of the game to extract details for.'),
});
export type ExtractGameDetailsInput = z.infer<typeof ExtractGameDetailsInputSchema>;

const ExtractGameDetailsOutputSchema = z.object({
  author: z.string().describe('The name of the author or development team of the game.'),
  importantMissions: z.array(z.string()).describe('A list of important missions or quests in the game.'),
  characterNames: z.array(z.string()).describe('A list of the main character names in the game.'),
  relevantImages: z.array(z.string()).describe('A list of data URIs of relevant images from the game.'),
});
export type ExtractGameDetailsOutput = z.infer<typeof ExtractGameDetailsOutputSchema>;

export async function extractGameDetails(input: ExtractGameDetailsInput): Promise<ExtractGameDetailsOutput> {
  return extractGameDetailsFlow(input);
}

const extractGameDetailsPrompt = ai.definePrompt({
  name: 'extractGameDetailsPrompt',
  input: {schema: ExtractGameDetailsInputSchema},
  output: {schema: ExtractGameDetailsOutputSchema},
  prompt: `You are an AI expert in video game lore.

You will extract key details about the game, including the author, important missions, main characters, and relevant images.

Game Name: {{{gameName}}}

Extract the following information:
- Author: The name of the author or development team.
- Important Missions: A list of important missions or quests.
- Character Names: A list of the main character names.
- Relevant Images: Create search queries to find relevant images from the game, and return those queries.  Do NOT return the images, just the search queries.

Output the information in JSON format.`,
});

const extractGameDetailsFlow = ai.defineFlow(
  {
    name: 'extractGameDetailsFlow',
    inputSchema: ExtractGameDetailsInputSchema,
    outputSchema: ExtractGameDetailsOutputSchema,
  },
  async input => {
    const {output} = await extractGameDetailsPrompt(input);
    return output!;
  }
);
