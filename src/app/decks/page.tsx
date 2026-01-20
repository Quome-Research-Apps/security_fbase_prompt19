import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlusCircle } from 'lucide-react';
import { DeckCard } from '@/components/deck-card';
import { decks } from '@/lib/mock-data';
import Link from 'next/link';

export default function DecksPage() {
  const myDecks = decks.filter((deck) => deck.isSubscribed);
  const publicDecks = decks.filter((deck) => !deck.isSubscribed);

  return (
    <Tabs defaultValue="my-decks" className="w-full">
      <div className="flex items-center justify-between mb-6">
        <TabsList>
          <TabsTrigger value="my-decks">My Decks</TabsTrigger>
          <TabsTrigger value="public-decks">Browse Public</TabsTrigger>
        </TabsList>
        <Button asChild>
          <Link href="/decks/create">
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Deck
          </Link>
        </Button>
      </div>
      <TabsContent value="my-decks">
        {myDecks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {myDecks.map((deck) => (
              <DeckCard key={deck.id} deck={deck} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <h3 className="font-headline text-xl font-semibold">No Decks Yet</h3>
            <p className="text-muted-foreground mt-2">Create your first deck or browse public decks to get started.</p>
          </div>
        )}
      </TabsContent>
      <TabsContent value="public-decks">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {publicDecks.map((deck) => (
            <DeckCard key={deck.id} deck={deck} />
          ))}
        </div>
      </TabsContent>
    </Tabs>
  );
}
