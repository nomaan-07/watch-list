"use client";
import {
  CompletedSeriesType,
  EpisodeSortType,
  SeriesFilterType,
  WatchedTimeSortType,
} from "@/types";
import { useState } from "react";
import CompletedTable from "./CompletedTable";
import CompletedTableControls from "./CompletedTableControls";

interface CompletedSeriesClientProps {
  series: CompletedSeriesType[];
}

function CompletedSeriesClient({ series }: CompletedSeriesClientProps) {
  const [typeFilter, setTypeFilter] = useState<SeriesFilterType>("all");
  const [episodeSort, setEpisodeSort] = useState<EpisodeSortType>("default");
  const [watchedTimeSort, setWatchedTimeSort] =
    useState<WatchedTimeSortType>("default");

  let filteredSeries = [...series];

  if (typeFilter !== "all")
    filteredSeries = filteredSeries.filter((item) => item.type === typeFilter);

  if (episodeSort !== "default")
    filteredSeries = filteredSeries.sort((a, b) =>
      episodeSort === "fewest"
        ? a.total_episodes - b.total_episodes
        : b.total_episodes - a.total_episodes,
    );

  if (watchedTimeSort !== "default")
    filteredSeries = filteredSeries.sort((a, b) =>
      watchedTimeSort === "shortest"
        ? a.watched_time_minutes - b.watched_time_minutes
        : b.watched_time_minutes - a.watched_time_minutes,
    );

  function handleEpisodeSortChange(value: EpisodeSortType) {
    setEpisodeSort(value);
    if (value !== "default") setWatchedTimeSort("default");
  }

  function handleWatchedTimeSortChange(value: WatchedTimeSortType) {
    setWatchedTimeSort(value);
    if (value !== "default") setEpisodeSort("default");
  }

  const hasFilter =
    typeFilter !== "all" ||
    episodeSort !== "default" ||
    watchedTimeSort !== "default";

  function resetFilters() {
    setTypeFilter("all");
    setEpisodeSort("default");
    setWatchedTimeSort("default");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <CompletedTableControls
          typeFilter={typeFilter}
          episodeSort={episodeSort}
          watchedTimeSort={watchedTimeSort}
          hasFilter={hasFilter}
          onTypeFilterChange={setTypeFilter}
          onEpisodeSortChange={handleEpisodeSortChange}
          onWatchedTimeSortChange={handleWatchedTimeSortChange}
          onReset={resetFilters}
        />

        <span>{filteredSeries.length}</span>
      </div>
      <CompletedTable series={filteredSeries} />
    </div>
  );
}

export default CompletedSeriesClient;
