import { PlaceHolderImages } from './placeholder-images';

export const studyActivity = Array.from({ length: 365 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - i);
  return {
    date: date.toISOString().split('T')[0],
    count: Math.floor(Math.random() * 25),
    level: Math.floor(Math.random() * 5),
  };
});

export const recallRateData = [
  { date: 'Jan 24', rate: 75 },
  { date: 'Feb 24', rate: 78 },
  { date: 'Mar 24', rate: 85 },
  { date: 'Apr 24', rate: 82 },
  { date: 'May 24', rate: 88 },
  { date: 'Jun 24', rate: 91 },
  { date: 'Jul 24', rate: 90 },
];

export const futureReviewsData = [
  { day: 'Today', reviews: 42 },
  { day: '+1 day', reviews: 68 },
  { day: '+2 days', reviews: 55 },
  { day: '+3 days', reviews: 72 },
  { day: '+4 days', reviews: 40 },
  { day: '+5 days', reviews: 88 },
  { day: '+6 days', reviews: 95 },
];

export const decks = [
    { id: '1', title: 'Advanced JavaScript Concepts', creator: 'AI Prof', cards: 150, image: PlaceHolderImages[0], isSubscribed: true },
    { id: '2', title: 'JLPT N2 Kanji', creator: 'Nihongo Sensei', cards: 500, image: PlaceHolderImages[1], isSubscribed: true },
    { id: '3', title: 'Medical School: Anatomy', creator: 'Dr. Ada', cards: 1200, image: PlaceHolderImages[2], isSubscribed: false },
    { id: '4', title: 'React Hooks In-Depth', creator: 'AI Prof', cards: 85, image: PlaceHolderImages[3], isSubscribed: true },
    { id: '5', title: 'World Capitals', creator: 'Geography Buff', cards: 195, image: PlaceHolderImages[4], isSubscribed: false },
    { id: '6', title: 'Bar Exam Prep: Torts', creator: 'Law School Pro', cards: 350, image: PlaceHolderImages[5], isSubscribed: false },
];

export const flashcards = [
    { id: 'c1', front: 'What is a closure in JavaScript?', back: 'A closure is the combination of a function bundled together (enclosed) with references to its surrounding state (the lexical environment). In other words, a closure gives you access to an outer function’s scope from an inner function.'},
    { id: 'c2', front: 'Explain the concept of "hoisting" in JavaScript.', back: 'Hoisting is JavaScript\'s default behavior of moving declarations to the top. In JavaScript, a variable can be declared after it has been used. In other words; a variable can be used before it has been declared.'},
    { id: 'c3', front: 'What is the difference between `let`, `const`, and `var`?', back: '`var` declarations are globally scoped or function scoped while `let` and `const` are block scoped. `var` variables can be updated and re-declared within its scope; `let` variables can be updated but not re-declared; `const` variables can neither be updated nor re-declared.'},
];
