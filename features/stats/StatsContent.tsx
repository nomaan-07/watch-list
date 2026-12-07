import { getAllSeriesForStats } from "@/lib/queries/series.server";
import { io } from "next/cache";

import {
  ActivityIcon,
  ArchiveIcon,
  CheckCircle2Icon,
  Clock7Icon,
  DownloadIcon,
  PlayCircleIcon,
  TvIcon,
} from "lucide-react";

import {
  downloadedOptions,
  releaseStatusOptions,
  typeOptions,
} from "@/constants";
import { formatDuration } from "@/helpers";
import StatsCard from "./StatsCard";
import StatsDistribution from "./StatsDistribution";
import StatsProgress from "./StatsProgress";

const typeColors = {
  anime: "bg-purple-500",
  animation: "bg-orange-500",
  series: "bg-blue-500",
  "k-drama": "bg-pink-500",
  donghua: "bg-emerald-500",
};
const releaseStatusColors = {
  airing: "bg-green-500",
  ongoing: "bg-yellow-500",
  ended: "bg-mauve-500",
  canceled: "bg-red-500",
};
const downloadedColors = {
  yes: "bg-green-600",
  partially: "bg-yellow-600",
  no: "bg-red-600",
};

async function StatsContent() {
  await io();

  const series = await getAllSeriesForStats();

  const totalSeries = series.length;

  const completedSeries = series.filter(
    (item) =>
      (item.release_status === "ended" || item.release_status === "canceled") &&
      item.watched_episodes === item.total_episodes,
  ).length;

  const currentlyWatching = series.filter(
    (item) =>
      item.watched_episodes > 0 && item.watched_episodes < item.total_episodes,
  ).length;

  const totalEpisodes = series.reduce(
    (sum, item) => sum + item.total_episodes,
    0,
  );

  const watchedEpisodes = series.reduce(
    (sum, item) => sum + item.watched_episodes,
    0,
  );

  const watchedTime = series.reduce(
    (sum, item) => sum + item.watched_episodes * item.episode_duration,
    0,
  );

  const typeStats = typeOptions.map((type) => ({
    name: type,
    count: series.filter((item) => item.type.toLowerCase() === type).length,
    color: typeColors[type],
  }));

  const releaseStats = releaseStatusOptions.map((status) => ({
    name: status,
    count: series.filter((item) => item.release_status === status).length,
    color: releaseStatusColors[status],
  }));

  const downloadStats = downloadedOptions.map((status) => ({
    name: status,
    count: series.filter(
      (item) =>
        item.downloaded === status &&
        item.total_episodes > item.watched_episodes,
    ).length,
    color: downloadedColors[status],
  }));

  const stats = [
    {
      title: "Total Series",
      value: totalSeries,
      description: "Series in your collection",
      icon: TvIcon,
    },
    {
      title: "Completed",
      value: completedSeries,
      description: "Fully watched series",
      icon: CheckCircle2Icon,
    },
    {
      title: "Currently Watching",
      value: currentlyWatching,
      description: "Series currently in progress",
      icon: PlayCircleIcon,
    },
    {
      title: "Watch Time",
      value: formatDuration(watchedTime),
      description: `${Math.floor(watchedTime / 1440).toLocaleString()} days spent watching`,
      icon: Clock7Icon,
    },
  ];

  const distributions = [
    {
      title: "Series by Type",
      icon: ArchiveIcon,
      totalSeries,
      items: typeStats,
    },
    {
      title: "Release Status",
      icon: ActivityIcon,
      totalSeries,
      items: releaseStats,
    },
    {
      title: "Download Status",
      icon: DownloadIcon,
      totalSeries: series.filter(
        (item) => item.total_episodes > item.watched_episodes,
      ).length,
      items: downloadStats,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Your Watching Overview
        </h1>
        <p className="text-muted-foreground text-sm">
          Your collection at a glance
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Overall Progress */}
      <StatsProgress
        totalEpisodes={totalEpisodes}
        watchedEpisodes={watchedEpisodes}
      />

      {/* Distribution Cards */}
      <div className="grid gap-4 lg:grid-cols-3">
        {distributions.map((distribution) => (
          <StatsDistribution key={distribution.title} {...distribution} />
        ))}
      </div>
    </div>
  );
}

export default StatsContent;
