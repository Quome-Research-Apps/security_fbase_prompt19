import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { StudyHeatmap } from '@/components/dashboard/study-heatmap';
import { RecallRateChart } from '@/components/dashboard/recall-rate-chart';
import { FutureReviewsChart } from '@/components/dashboard/future-reviews-chart';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline text-2xl">Welcome back, Learner!</CardTitle>
            <CardDescription>You have 42 reviews due today. Let&apos;s get to it!</CardDescription>
          </div>
          <Button asChild size="lg">
            <Link href="/study/1">Start Studying</Link>
          </Button>
        </CardHeader>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline">Study Activity</CardTitle>
            <CardDescription>Your learning streak over the last year.</CardDescription>
          </CardHeader>
          <CardContent>
            <StudyHeatmap />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Recall Rate</CardTitle>
            <CardDescription>Long-term recall performance.</CardDescription>
          </CardHeader>
          <CardContent>
            <RecallRateChart />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Forecast</CardTitle>
          <CardDescription>Projected review load for the next 7 days.</CardDescription>
        </CardHeader>
        <CardContent>
          <FutureReviewsChart />
        </CardContent>
      </Card>
    </div>
  );
}
