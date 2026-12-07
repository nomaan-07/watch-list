"use client";

import RandomSeriesPicker from "@/components/ui/RandomSeriesPicker";
import SearchInput from "@/components/ui/SearchInput";
import {
  CurrentlyWatchingType,
  DownloadedFilterType,
  EpisodeDurationSortType,
  EpisodeSortType,
  ProgressSortType,
  ReleaseStatusFilterType,
  RemainingTimeSortType,
  SeriesFilterType,
} from "@/types";
import { useState } from "react";
import CurrentlyWatchingTable from "./CurrentlyWatchingTable";
import CurrentlyWatchingTableControls from "./CurrentlyWatchingTableControls";

interface CurrentlyWatchingClientProps {
  series: CurrentlyWatchingType[];
}

function CurrentlyWatchingClient({ series }: CurrentlyWatchingClientProps) {
  const [downloadedFilter, setDownloadedFilter] =
    useState<DownloadedFilterType>("all");

  const [remainingEpisodeSort, setRemainingEpisodeSort] =
    useState<EpisodeSortType>("default");

  const [releaseStatusFilter, setReleaseStatusFilter] =
    useState<ReleaseStatusFilterType>("all");

  const [episodeDurationSort, setEpisodeDurationSort] =
    useState<EpisodeDurationSortType>("default");

  const [remainingTimeSort, setRemainingTimeSort] =
    useState<RemainingTimeSortType>("default");

  const [typeFilter, setTypeFilter] = useState<SeriesFilterType>("all");
  const [progressSort, setProgressSort] = useState<ProgressSortType>("default");
  const [search, setSearch] = useState("");

  let filteredSeries = [...series].sort((a, b) => {
    const aComplete = a.watched_episodes === a.total_episodes;
    const bComplete = b.watched_episodes === b.total_episodes;
    return Number(aComplete) - Number(bComplete);
  });

  if (downloadedFilter !== "all") {
    filteredSeries = filteredSeries.filter(
      (item) =>
        item.downloaded === downloadedFilter &&
        item.total_episodes !== item.watched_episodes,
    );
  }

  if (remainingEpisodeSort !== "default") {
    filteredSeries = filteredSeries
      .filter((item) => item.total_episodes !== item.watched_episodes)
      .sort((a, b) =>
        remainingEpisodeSort === "fewest"
          ? a.remaining_episodes - b.remaining_episodes
          : b.remaining_episodes - a.remaining_episodes,
      );
  }

  if (releaseStatusFilter !== "all") {
    filteredSeries = filteredSeries.filter(
      (item) => item.release_status === releaseStatusFilter,
    );
  }

  if (episodeDurationSort !== "default") {
    filteredSeries = filteredSeries
      .filter((item) => item.total_episodes !== item.watched_episodes)
      .sort((a, b) =>
        episodeDurationSort === "shortest"
          ? a.episode_duration - b.episode_duration
          : b.episode_duration - a.episode_duration,
      );
  }

  if (remainingTimeSort !== "default") {
    filteredSeries = filteredSeries
      .filter((item) => item.total_episodes !== item.watched_episodes)
      .sort((a, b) =>
        remainingTimeSort === "least"
          ? a.remaining_time - b.remaining_time
          : b.remaining_time - a.remaining_time,
      );
  }

  if (typeFilter !== "all") {
    filteredSeries = filteredSeries.filter((item) => item.type === typeFilter);
  }

  if (progressSort !== "default" && progressSort !== "completed") {
    filteredSeries = filteredSeries
      .filter((item) => item.total_episodes !== item.watched_episodes)
      .sort((a, b) =>
        progressSort === "least"
          ? a.progress - b.progress
          : b.progress - a.progress,
      );
  } else if (progressSort === "completed") {
    filteredSeries = filteredSeries.filter(
      (item) => item.total_episodes === item.watched_episodes,
    );
  }

  if (search.trim() !== "") {
    const q = search.trim().toLowerCase();
    filteredSeries = filteredSeries.filter((item) =>
      item.name.toLowerCase().includes(q),
    );
  }

  const hasFilter =
    downloadedFilter !== "all" ||
    remainingEpisodeSort !== "default" ||
    releaseStatusFilter !== "all" ||
    episodeDurationSort !== "default" ||
    remainingTimeSort !== "default" ||
    typeFilter !== "all" ||
    progressSort !== "default" ||
    search.trim() !== "";

  function handleRemainingEpisodeSortChange(value: EpisodeSortType) {
    setRemainingEpisodeSort(value);
    setEpisodeDurationSort("default");
    setRemainingTimeSort("default");
    setProgressSort("default");
  }

  function handleEpisodeDurationSortChange(value: EpisodeDurationSortType) {
    setEpisodeDurationSort(value);
    setRemainingEpisodeSort("default");
    setRemainingTimeSort("default");
    setProgressSort("default");
  }

  function handleRemainingTimeSortChange(value: RemainingTimeSortType) {
    setRemainingTimeSort(value);
    setRemainingEpisodeSort("default");
    setEpisodeDurationSort("default");
    setProgressSort("default");
  }

  function handleProgressSortChange(value: ProgressSortType) {
    setProgressSort(value);
    setRemainingEpisodeSort("default");
    setEpisodeDurationSort("default");
    setRemainingTimeSort("default");
  }

  function resetFilters() {
    setDownloadedFilter("all");
    setRemainingEpisodeSort("default");
    setReleaseStatusFilter("all");
    setEpisodeDurationSort("default");
    setRemainingTimeSort("default");
    setTypeFilter("all");
    setProgressSort("default");
    setSearch("");
  }

  return (
    <div className="space-y-6">
      <CurrentlyWatchingTableControls
        downloadedFilter={downloadedFilter}
        remainingEpisodeSort={remainingEpisodeSort}
        releaseStatusFilter={releaseStatusFilter}
        episodeDurationSort={episodeDurationSort}
        remainingTimeSort={remainingTimeSort}
        typeFilter={typeFilter}
        progressSort={progressSort}
        hasFilter={hasFilter}

        onDownloadedFilterChange={setDownloadedFilter}
        onRemainingEpisodeSortChange={handleRemainingEpisodeSortChange}
        onReleaseStatusFilterChange={setReleaseStatusFilter}
        onEpisodeDurationSortChange={handleEpisodeDurationSortChange}
        onRemainingTimeSortChange={handleRemainingTimeSortChange}
        onTypeFilterChange={setTypeFilter}
        onProgressSortChange={handleProgressSortChange}
        onReset={resetFilters}
      />
      <div className="flex items-end justify-between">
        <SearchInput value={search} onChange={setSearch} />
        <span className="text-muted-foreground">
          {filteredSeries.length} series
        </span>
      </div>
      <RandomSeriesPicker series={filteredSeries} />
      <CurrentlyWatchingTable series={filteredSeries} />
    </div>
  );
}

export default CurrentlyWatchingClient;
