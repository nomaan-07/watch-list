export type SeriesType =
  "anime" | "animation" | "series" | "k-drama" | "donghua";

export type SeriesFilterType = SeriesType | "all";
export type EpisodeSortType = "default" | "fewest" | "most";
export type WatchedTimeSortType = "default" | "shortest" | "longest";

export type ReleaseStatusType = "airing" | "ongoing" | "ended" | "canceled";
export type DownloadedType = "yes" | "partially" | "no";

export type ReleaseStatusFilterType = ReleaseStatusType | "completed" | "all";
export type EpisodeDurationSortType = "default" | "shortest" | "longest";
export type RemainingTimeSortType = "default" | "least" | "most";
export type ProgressSortType = "default" | "least" | "most";
export type DownloadedFilterType = "all" | "yes" | "partially" | "no";

export type CompletedSeriesType = {
  id: string;
  name: string;
  total_episodes: number;
  watched_episodes: number;
  episode_duration: number;
  type: SeriesType;
  genres: string;
  watched_time: string;
  watched_time_minutes: number;
};

export type CurrentlyWatchingType = {
  id: string;
  name: string;
  total_episodes: number;
  watched_episodes: number;
  release_status: ReleaseStatusType;
  episode_duration: number;
  type: SeriesType;
  genres: string;
  downloaded: DownloadedType;
  description: string;
  remaining_episodes: number;
  remaining_time: number;
  progress: number;
};
