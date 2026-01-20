import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookCopy, PlusCircle } from 'lucide-react';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

type Deck = {
  id: string;
  title: string;
  creator: string;
  cards: number;
  image: ImagePlaceholder;
  isSubscribed: boolean;
};

export function DeckCard({ deck }: { deck: Deck }) {
  return (
    <Card className="flex flex-col overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20">
      <CardHeader className="p-0">
        <Link href={`/decks/${deck.id}`} className="block">
          <Image
            src={deck.image.imageUrl}
            alt={deck.image.description}
            data-ai-hint={deck.image.imageHint}
            width={600}
            height={400}
            className="aspect-[3/2] w-full object-cover"
          />
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-1">
        <Link href={`/decks/${deck.id}`}>
          <CardTitle className="font-headline text-lg hover:text-primary transition-colors">
            {deck.title}
          </CardTitle>
        </Link>
        <p className="text-sm text-muted-foreground mt-1">by {deck.creator}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <BookCopy className="h-4 w-4" />
          <span>{deck.cards} cards</span>
        </div>
        {deck.isSubscribed ? (
          <Button variant="secondary" size="sm" asChild>
            <Link href={`/study/${deck.id}`}>Study</Link>
          </Button>
        ) : (
          <Button variant="outline" size="sm">
            <PlusCircle className="h-4 w-4 mr-2" />
            Subscribe
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
