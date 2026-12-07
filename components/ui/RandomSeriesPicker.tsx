"use client";

import { Dices, RefreshCw } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./dialog";

import type { CurrentlyWatchingType } from "@/types";
import SeriesTypeBadge from "./SeriesTypeBadge";
import StatusBadge from "./StatusBadge";

interface RandomSeriesPickerProps {
  series: CurrentlyWatchingType[];
}

function RandomSeriesPicker({ series }: RandomSeriesPickerProps) {
  const [selectedSeries, setSelectedSeries] =
    useState<CurrentlyWatchingType | null>(null);

  const [open, setOpen] = useState(false);

  function handleRandomSelection() {
    const availableSeries = series.filter(
      (item) =>
        item.downloaded !== "no" && item.watched_episodes < item.total_episodes,
    );

    if (availableSeries.length === 0) return;

    const candidates = selectedSeries
      ? availableSeries.filter((item) => item.id !== selectedSeries.id)
      : availableSeries;

    const pool = candidates.length > 0 ? candidates : availableSeries;

    const randomIndex = Math.floor(Math.random() * pool.length);

    setSelectedSeries(pool[randomIndex]);
    setOpen(true);
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-muted-foreground text-sm">
          Don&apos;t know what to watch?
        </span>

        <Button
          variant="outline"
          size="sm"
          onClick={handleRandomSelection}
          disabled={series.length === 0}
          className="gap-2"
        >
          <Dices className="size-4" />
          Surprise me
        </Button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Dices className="text-primary size-5" />
              Your next watch!
            </DialogTitle>

            <DialogDescription>
              Fate has chosen your next series. What do you think?
            </DialogDescription>
          </DialogHeader>

          {selectedSeries && (
            <div className="space-y-5 py-3">
              <div className="space-y-3">
                <h3 className="text-xl font-bold">{selectedSeries.name}</h3>

                <div className="flex flex-wrap gap-2">
                  <SeriesTypeBadge type={selectedSeries.type} />
                  <StatusBadge status={selectedSeries.release_status} />
                </div>
              </div>
              <p
                className={
                  selectedSeries.downloaded === "yes"
                    ? "text-green-600"
                    : "text-amber-600"
                }
              >
                {selectedSeries.downloaded === "yes" ? "Fully" : "Partially"}{" "}
                Downloaded
              </p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    Watching progress
                  </span>

                  <span className="font-medium">
                    {selectedSeries.watched_episodes}/
                    {selectedSeries.total_episodes}
                  </span>
                </div>

                <Progress value={selectedSeries.progress} />

                <p className="text-muted-foreground text-right text-xs">
                  {selectedSeries.progress}% completed
                </p>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  Remaining episodes
                </span>

                <span className="font-medium">
                  {selectedSeries.remaining_episodes}
                </span>
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={handleRandomSelection}
                >
                  <RefreshCw className="size-4" />
                  Try again
                </Button>

                <Button className="flex-1" onClick={() => setOpen(false)}>
                  Let&apos;s watch!
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

export default RandomSeriesPicker;
