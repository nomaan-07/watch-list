import {
  DownloadedFilterType,
  DownloadedType,
  ProgressSortType,
  ReleaseStatusFilterType,
  ReleaseStatusType,
  SeriesFilterType,
  SeriesType,
  SortAmountType,
  SortCountType,
  SortLengthType,
} from "./types";

export const typeOptions: SeriesType[] = [
  "anime",
  "animation",
  "series",
  "k-drama",
  "donghua",
];

export const releaseStatusOptions: ReleaseStatusType[] = [
  "airing",
  "ongoing",
  "ended",
  "canceled",
];
export const downloadedOptions: DownloadedType[] = ["yes", "partially", "no"];

const countSortOptions: SortCountType[] = ["default", "fewest", "most"];
const lengthSortOptions: SortLengthType[] = ["default", "shortest", "longest"];
const amountSortOptions: SortAmountType[] = ["default", "least", "most"];

export const totalEpisodesSortOptions = countSortOptions;
export const remainingEpisodesSortOptions = countSortOptions;
export const watchedTimeSortOptions = lengthSortOptions;
export const episodeDurationSortOptions = lengthSortOptions;
export const remainingTimeSortOptions = amountSortOptions;
export const progressSortOptions: ProgressSortType[] = [
  ...amountSortOptions,
  "completed",
];

export const seriesTypeFilterOptions: SeriesFilterType[] = [
  "all",
  ...typeOptions,
];

export const downloadedFilterOptions: DownloadedFilterType[] = [
  "all",
  ...downloadedOptions,
];
export const releaseStatusFilterOptions: ReleaseStatusFilterType[] = [
  "all",
  ...releaseStatusOptions,
];
