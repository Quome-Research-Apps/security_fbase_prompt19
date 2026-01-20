"use client";

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { studyActivity } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function StudyHeatmap() {
  const weeks = Array.from({ length: 53 }, (_, i) => (
    <div key={i} className="grid grid-rows-7 gap-1">
      {Array.from({ length: 7 }, (_, j) => {
        const dayIndex = i * 7 + j - (53 * 7 - studyActivity.length);
        const activity = studyActivity[studyActivity.length - 1 - dayIndex];
        if (!activity) {
          return <div key={j} className="h-3 w-3 rounded-sm bg-secondary" />;
        }
        return (
          <TooltipProvider key={activity.date} delayDuration={0}>
            <Tooltip>
              <TooltipTrigger asChild>
                <div
                  className={cn("h-3 w-3 rounded-sm", {
                    "bg-secondary": activity.level === 0,
                    "bg-accent/30": activity.level === 1,
                    "bg-accent/50": activity.level === 2,
                    "bg-accent/70": activity.level === 3,
                    "bg-accent": activity.level === 4,
                  })}
                />
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-sm">
                  {activity.count} reviews on {new Date(activity.date).toLocaleDateString()}
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      })}
    </div>
  ));

  return (
    <div className="flex justify-center gap-1 overflow-x-auto pb-2">
      {weeks}
    </div>
  );
}
