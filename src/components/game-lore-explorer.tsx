'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { searchForGame, type SearchState } from '@/app/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ImageCarousel } from '@/components/image-carousel';
import { Search, LoaderCircle, Gamepad2, Users, ListChecks, Image as ImageIcon } from 'lucide-react';

const initialState: SearchState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? (
        <LoaderCircle className="animate-spin" />
      ) : (
        <Search />
      )}
      <span className="ml-2">Search</span>
    </Button>
  );
}

export function GameLoreExplorer() {
  const [state, formAction] = useFormState(searchForGame, initialState);

  return (
    <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
          Game Lore Explorer
        </h1>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
          Enter the name of a video game to uncover its author, main characters, crucial missions, and iconic imagery.
        </p>
      </header>

      <div className="max-w-2xl mx-auto mb-12">
        <form action={formAction} className="flex flex-col sm:flex-row gap-2">
          <Input
            name="gameName"
            placeholder="e.g., The Witcher 3: Wild Hunt"
            required
            className="flex-grow text-base"
          />
          <SubmitButton />
        </form>
        {state.error && <p className="text-destructive mt-2 text-center sm:text-left">{state.error}</p>}
      </div>

      {state.data && (
        <Card className="max-w-4xl mx-auto overflow-hidden shadow-2xl shadow-primary/10 animate-in fade-in-50 duration-500 border-primary/20">
          <CardHeader className="p-6 bg-card">
            <CardTitle className="font-headline text-3xl">{state.data.gameName}</CardTitle>
            <CardDescription className="flex items-center gap-2 pt-2 text-base">
              <Gamepad2 className="h-5 w-5 text-primary" />
              <span>Author: {state.data.details.author}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 grid gap-8">
            <div className='grid md:grid-cols-2 gap-8'>
              <div>
                <h3 className="font-headline text-2xl mb-4 flex items-center gap-3">
                  <Users className="h-6 w-6 text-primary" />
                  Main Characters
                </h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  {state.data.details.characterNames.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="font-headline text-2xl mb-4 flex items-center gap-3">
                  <ListChecks className="h-6 w-6 text-primary" />
                  Important Missions
                </h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  {state.data.details.importantMissions.map((mission) => (
                    <li key={mission}>{mission}</li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div>
              <h3 className="font-headline text-2xl mb-4 flex items-center gap-3">
                <ImageIcon className="h-6 w-6 text-primary" />
                Image Gallery
              </h3>
              <ImageCarousel imageQueries={state.data.details.relevantImages} />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
