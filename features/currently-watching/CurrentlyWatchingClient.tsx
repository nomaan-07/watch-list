"use client";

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

  let filteredSeries = [...series];

  if (downloadedFilter !== "all")
    filteredSeries = filteredSeries.filter(
      (item) => item.downloaded === downloadedFilter,
    );

  if (remainingEpisodeSort !== "default")
    filteredSeries = filteredSeries.sort((a, b) =>
      remainingEpisodeSort === "fewest"
        ? a.remaining_episodes - b.remaining_episodes
        : b.remaining_episodes - a.remaining_episodes,
    );

  if (releaseStatusFilter !== "all" && releaseStatusFilter !== "completed") {
    filteredSeries = filteredSeries.filter(
      (item) => item.release_status === releaseStatusFilter,
    );
  }

  if (releaseStatusFilter === "completed") {
    filteredSeries = filteredSeries.filter(
      (item) =>
        item.release_status === "ongoing" &&
        item.total_episodes === item.watched_episodes,
    );
  }

  if (episodeDurationSort !== "default")
    filteredSeries = filteredSeries.sort((a, b) =>
      episodeDurationSort === "shortest"
        ? a.episode_duration - b.episode_duration
        : b.episode_duration - a.episode_duration,
    );

  if (remainingTimeSort !== "default")
    filteredSeries = filteredSeries.sort((a, b) =>
      remainingTimeSort === "least"
        ? a.remaining_time - b.remaining_time
        : b.remaining_time - a.remaining_time,
    );

  if (typeFilter !== "all")
    filteredSeries = filteredSeries.filter((item) => item.type === typeFilter);

  if (progressSort !== "default")
    filteredSeries = filteredSeries.sort((a, b) =>
      progressSort === "least"
        ? a.progress - b.progress
        : b.progress - a.progress,
    );

  const hasFilter =
    downloadedFilter !== "all" ||
    remainingEpisodeSort !== "default" ||
    releaseStatusFilter !== "all" ||
    episodeDurationSort !== "default" ||
    remainingTimeSort !== "default" ||
    typeFilter !== "all" ||
    progressSort !== "default";

  function onReset() {
    setDownloadedFilter("all");
    setRemainingEpisodeSort("default");
    setReleaseStatusFilter("all");
    setEpisodeDurationSort("default");
    setRemainingTimeSort("default");
    setTypeFilter("all");
    setProgressSort("default");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <CurrentlyWatchingTableControls
          downloadedFilter={downloadedFilter}
          remainingEpisodeSort={remainingEpisodeSort}
          releaseStatusFilter={releaseStatusFilter}
          episodeDurationSort={episodeDurationSort}
          remainingTimeSort={remainingTimeSort}
          typeFilter={typeFilter}
          progressSort={progressSort}
          hasFilter={hasFilter}

          onDownloadedFilterChange={(value) => {
            setDownloadedFilter(value);
          }}
          onRemainingEpisodeSortChange={(value) => {
            setRemainingEpisodeSort(value);
          }}
          onReleaseStatusFilterChange={(value) => {
            setReleaseStatusFilter(value);
          }}
          onEpisodeDurationSortChange={(value) => {
            setEpisodeDurationSort(value);
          }}
          onRemainingTimeSortChange={(value) => {
            setRemainingTimeSort(value);
          }}
          onTypeFilterChange={(value) => {
            setTypeFilter(value);
          }}
          onProgressSortChange={(value) => {
            setProgressSort(value);
          }}
          onReset={onReset}
        />
        <span>{filteredSeries.length}</span>
      </div>
      <CurrentlyWatchingTable series={filteredSeries} />
    </div>
  );
}

export default CurrentlyWatchingClient;
