import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/logo';
import { BarChart3, BrainCircuit, Zap } from 'lucide-react';

function LandingHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" aria-label="Cortex Academy Home">
          <Logo />
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Get Started Free</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}

const features = [
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: 'Intelligent SRS Engine',
    description: 'Our server-side Spaced Repetition System adapts to your memory, showing you cards right when you\'re about to forget them.',
  },
  {
    icon: <BarChart3 className="h-10 w-10 text-primary" />,
    title: 'Learning Analytics',
    description: 'Visualize your progress with a study heatmap, recall rate charts, and future review projections. Know what you know.',
  },
  {
    icon: <Zap className="h-10 w-10 text-primary" />,
    title: 'Create & Share Decks',
    description: 'Use our advanced card editor to build your own decks, or subscribe to high-quality public decks from the community.',
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <LandingHeader />
      <main className="flex-1">
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32">
          <div className="absolute inset-0 -z-10 bg-grid-white/[0.05]"></div>
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              Master Anything.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
              Cortex is a next-generation learning platform powered by a sophisticated Spaced Repetition System to optimize your study and retention.
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/signup">Start Learning Now</Link>
              </Button>
              <Button size="lg" variant="outline">
                <Link href="#features">Explore Features</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="features" className="py-20 md:py-32 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                A Smarter Way to Study
              </h2>
              <p className="mt-4 max-w-xl mx-auto text-lg text-muted-foreground">
                Everything you need to conquer your learning goals, faster.
              </p>
            </div>
            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="bg-card/80 backdrop-blur-sm transform hover:-translate-y-2 transition-transform duration-300">
                  <CardHeader className="items-center">
                    {feature.icon}
                    <CardTitle className="font-headline text-xl mt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center text-muted-foreground">
                    {feature.description}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-card">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row md:px-6">
          <Logo />
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Cortex Academy. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
