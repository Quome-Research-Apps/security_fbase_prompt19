import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/components/app-layout';

export default function CreateDeckPage() {
  return (
    <AppLayout pageTitle="Create New Deck">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Create a New Deck</CardTitle>
            <CardDescription>Fill in the details for your new study deck.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Deck Title</Label>
                <Input id="title" placeholder="e.g., Advanced JavaScript" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="A brief description of your deck." />
              </div>
              
              <div className="space-y-4 pt-4 border-t">
                 <h3 className="font-headline text-lg font-semibold">Add Cards</h3>
                 <div className="space-y-2">
                   <Label>Card 1 - Front</Label>
                   <Textarea placeholder="Enter the question or term." className="font-code" />
                 </div>
                 <div className="space-y-2">
                   <Label>Card 1 - Back</Label>
                   <Textarea placeholder="Enter the answer or definition." className="font-code" />
                 </div>
              </div>
              <p className="text-sm text-center text-muted-foreground">The advanced card editor will allow for images, lists, and code blocks.</p>

              <div className="flex justify-end gap-4 pt-4">
                <Button variant="outline" asChild><Link href="/decks">Cancel</Link></Button>
                <Button asChild><Link href="/decks">Create Deck</Link></Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
