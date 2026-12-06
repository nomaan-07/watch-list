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

type BaseSeriesType = {
  name: string;
  total_episodes: number;
  watched_episodes: number;
  episode_duration: number;
  genres: string;
};

export type SeriesFormValues = BaseSeriesType & {
  release_status: string;
  description: string | null;
  finished_date: string | null;
  downloaded: string;
  type: string;
};

export type CompletedSeriesType = BaseSeriesType & {
  id: string;
  watched_time: number;
  type: SeriesType;
};

export type CurrentlyWatchingType = BaseSeriesType & {
  id: string;
  release_status: ReleaseStatusType;
  downloaded: DownloadedType;
  description: string | null;
  remaining_episodes: number;
  remaining_time: number;
  progress: number;
  type: SeriesType;
};
