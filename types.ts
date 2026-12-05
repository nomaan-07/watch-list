type WithAll<T> = T | "all";
type WithDefault<T> = T | "default";

type SortCount = "fewest" | "most";
type SortAmount = "least" | "most";
type SortLength = "shortest" | "longest";

export type SeriesType =
  "anime" | "animation" | "series" | "k-drama" | "donghua";
export type ReleaseStatusType = "airing" | "ongoing" | "ended" | "canceled";
export type DownloadedType = "yes" | "partially" | "no";

export type SeriesFilterType = WithAll<SeriesType>;
export type EpisodeSortType = WithDefault<SortCount>;
export type WatchedTimeSortType = WithDefault<SortLength>;
export type ReleaseStatusFilterType = WithAll<ReleaseStatusType>;
export type EpisodeDurationSortType = WithDefault<SortLength>;
export type RemainingTimeSortType = WithDefault<SortAmount>;
export type ProgressSortType = WithDefault<SortAmount | "completed">;
export type DownloadedFilterType = WithAll<DownloadedType>;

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
