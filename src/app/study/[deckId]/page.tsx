"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, RotateCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { flashcards } from '@/lib/mock-data';

export default function StudyPage({ params }: { params: { deckId: string } }) {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  
  const currentCard = flashcards[currentCardIndex];
  const progress = ((currentCardIndex + 1) / flashcards.length) * 100;

  const handleShowAnswer = () => {
    setIsFlipped(true);
    setTimeout(() => setShowFeedback(true), 250);
  };
  
  const handleFeedback = (rating: 'again' | 'hard' | 'good' | 'easy') => {
    // In a real app, send feedback to the backend SRS engine
    console.log(`Deck ${params.deckId}, Card ${currentCard.id}, Rating: ${rating}`);
    
    setIsFlipped(false);
    setShowFeedback(false);

    // After a short delay to allow the card to flip back
    setTimeout(() => {
      if (currentCardIndex < flashcards.length - 1) {
        setCurrentCardIndex(currentCardIndex + 1);
      } else {
        // End of session
        alert("Session complete!");
        // Here you would redirect to a summary page or back to the dashboard
      }
    }, 250);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="p-4 flex items-center justify-between">
        <Button variant="ghost" asChild>
          <Link href="/decks">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Decks
          </Link>
        </Button>
        <div className="w-1/3">
          <Progress value={progress} />
        </div>
        <div className="w-[130px]"></div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-2xl" style={{ perspective: '1000px' }}>
          <div
            className={cn('relative w-full h-[400px] transition-transform duration-500')}
            style={{ transformStyle: 'preserve-3d', transform: isFlipped ? 'rotateY(180deg)' : '' }}
          >
            <Card className="absolute w-full h-full flex items-center justify-center p-6 text-center" style={{ backfaceVisibility: 'hidden' }}>
              <CardContent className="p-0">
                <p className="text-2xl md:text-3xl font-body">{currentCard.front}</p>
              </CardContent>
            </Card>
            <Card className="absolute w-full h-full flex items-center justify-center p-6 text-center" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
              <CardContent className="p-0">
                <p className="text-xl md:text-2xl font-body text-muted-foreground">{currentCard.back}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <footer className="p-6 flex justify-center h-[100px]">
        {!isFlipped ? (
          <Button size="lg" onClick={handleShowAnswer}>Show Answer</Button>
        ) : (
          <div className={cn("flex flex-col items-center gap-4 transition-opacity duration-300", showFeedback ? "opacity-100" : "opacity-0")}>
            <div className="grid grid-cols-4 gap-4">
              <Button variant="destructive" onClick={() => handleFeedback('again')}>Again</Button>
              <Button variant="secondary" onClick={() => handleFeedback('hard')}>Hard</Button>
              <Button variant="secondary" onClick={() => handleFeedback('good')}>Good</Button>
              <Button variant="default" onClick={() => handleFeedback('easy')}>Easy</Button>
            </div>
            <p className="text-xs text-muted-foreground">How well did you remember?</p>
          </div>
        )}
      </footer>
    </div>
  );
}
