'use server';

import { z } from 'zod';
import { extractGameDetails, type ExtractGameDetailsOutput } from '@/ai/flows/extract-game-details';

export interface SearchState {
  data?: {
    gameName: string;
    details: ExtractGameDetailsOutput;
  };
  error?: string;
}

const gameSchema = z.string().min(1, 'Game name cannot be empty.');

export async function searchForGame(
  prevState: SearchState,
  formData: FormData
): Promise<SearchState> {
  const gameName = formData.get('gameName');

  const validatedGameName = gameSchema.safeParse(gameName);

  if (!validatedGameName.success) {
    return { error: validatedGameName.error.errors[0].message };
  }

  try {
    const details = await extractGameDetails({ gameName: validatedGameName.data });
    return {
      data: {
        gameName: validatedGameName.data,
        details,
      },
    };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to get game details. Please try another game.' };
  }
}
