"use client";
import SearchInput from "@/components/ui/SearchInput";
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
  const [search, setSearch] = useState("");

  let filteredSeries = [...series];

  if (typeFilter !== "all") {
    filteredSeries = filteredSeries.filter((item) => item.type === typeFilter);
  }

  if (episodeSort !== "default") {
    filteredSeries = filteredSeries.sort((a, b) =>
      episodeSort === "fewest"
        ? a.total_episodes - b.total_episodes
        : b.total_episodes - a.total_episodes,
    );
  }

  if (watchedTimeSort !== "default") {
    filteredSeries = filteredSeries.sort((a, b) =>
      watchedTimeSort === "shortest"
        ? a.watched_time - b.watched_time
        : b.watched_time - a.watched_time,
    );
  }

  if (search.trim() !== "") {
    const q = search.trim().toLowerCase();
    filteredSeries = filteredSeries.filter((item) =>
      item.name.toLowerCase().includes(q),
    );
  }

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
    watchedTimeSort !== "default" ||
    search.trim() !== "";

  function resetFilters() {
    setTypeFilter("all");
    setEpisodeSort("default");
    setWatchedTimeSort("default");
    setSearch("");
  }

  return (
    <div className="space-y-6">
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

      <div className="flex items-end justify-between">
        <SearchInput value={search} onChange={setSearch} />
        <span className="text-muted-foreground">
          {filteredSeries.length} series
        </span>
      </div>

      <CompletedTable series={filteredSeries} />
    </div>
  );
}

export default CompletedSeriesClient;
