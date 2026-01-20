import { BrainCircuit } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className, inApp = false }: { className?: string; inApp?: boolean }) {
  const content = (
    <div className={cn("flex items-center gap-2 text-primary transition-transform duration-300 hover:scale-105", className)}>
      <BrainCircuit className={inApp ? "h-6 w-6" : "h-8 w-8"} />
      <span className={cn("font-bold font-headline text-foreground", inApp ? "text-xl" : "text-2xl")}>
        Cortex
      </span>
    </div>
  );
  
  if (inApp) {
    return content;
  }
  
  return (
    <Link href="/" aria-label="Cortex Academy Home">
      {content}
    </Link>
  );
}
