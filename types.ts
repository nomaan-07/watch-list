export type SeriesType =
  "anime" | "animation" | "series" | "k-drama" | "donghua";

export type SeriesFilterType = SeriesType | "all";

export type EpisodeSortType = "default" | "fewest" | "most";
export type WatchedTimeSortType = "default" | "shortest" | "longest";

export type CompletedSeries = {
  watched_time: string;
  id: string;
  name: string;
  total_episodes: number;
  watched_episodes: number;
  episode_duration: number;
  type: SeriesType;
  genres: string;
  watched_time_minutes: number;
};
