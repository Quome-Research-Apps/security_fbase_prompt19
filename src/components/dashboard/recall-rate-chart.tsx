"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { recallRateData } from "@/lib/mock-data";

const chartConfig = {
  rate: {
    label: "Recall Rate",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export function RecallRateChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[200px] w-full">
      <BarChart accessibilityLayer data={recallRateData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis
          tickFormatter={(value) => `${value}%`}
          domain={[0, 100]}
          tickLine={false}
          axisLine={false}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar dataKey="rate" fill="var(--color-rate)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
