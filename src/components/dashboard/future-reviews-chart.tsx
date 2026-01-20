"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { futureReviewsData } from "@/lib/mock-data";

const chartConfig = {
  reviews: {
    label: "Reviews",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig;

export function FutureReviewsChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[200px] w-full">
      <BarChart accessibilityLayer data={futureReviewsData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="day"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar dataKey="reviews" fill="var(--color-reviews)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
