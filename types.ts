type WithAll<T> = T | "all";
type WithDefault<T> = T | "default";

export type SortCountType = WithDefault<"fewest" | "most">;
export type SortAmountType = WithDefault<"least" | "most">;
export type SortLengthType = WithDefault<"shortest" | "longest">;

export type SeriesType =
  "anime" | "animation" | "series" | "k-drama" | "donghua";
export type ReleaseStatusType = "airing" | "ongoing" | "ended" | "canceled";
export type DownloadedType = "yes" | "partially" | "no";

export type SeriesFilterType = WithAll<SeriesType>;
export type ReleaseStatusFilterType = WithAll<ReleaseStatusType>;
export type DownloadedFilterType = WithAll<DownloadedType>;

export type EpisodeSortType = SortCountType;
export type WatchedTimeSortType = SortLengthType;
export type EpisodeDurationSortType = SortLengthType;
export type RemainingTimeSortType = SortAmountType;
export type ProgressSortType = SortAmountType | "completed";

export type SeriesFormValues = {
  name: string;
  total_episodes: number;
  watched_episodes: number;
  release_status: string;
  episode_duration: number;
  type: string;
  genres: string;
  description: string | null;
  finished_date: string | null;
  downloaded: string;
};

export type CompletedSeriesType = {
  id: string;
  name: string;
  total_episodes: number;
  watched_episodes: number;
  episode_duration: number;
  type: SeriesType;
  genres: string;
  watched_time: number;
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
  description: string | null;
  remaining_episodes: number;
  remaining_time: number;
  progress: number;
};
