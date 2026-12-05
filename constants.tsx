export const typeOptions = [
  "anime",
  "animation",
  "series",
  "k-drama",
  "donghua",
];

export const releaseStatusOptions = ["airing", "ongoing", "ended", "canceled"];
export const downloadedOptions = ["yes", "partially", "no"];

export const totalEpisodesSortOptions = ["default", "fewest", "most"];
export const watchedTimeSortOptions = ["default", "shortest", "longest"];
export const seriesTypeFilterOptions = ["all", ...typeOptions];

export const remainingEpisodesSortOptions = ["default", "fewest", "most"];

export const releaseStatusFilterOptions = [
  "all",
  ...releaseStatusOptions,
  "completed",
];

export const episodeDurationSortOptions = ["default", "shortest", "longest"];

export const remainingTimeSortOptions = ["default", "least", "most"];

export const progressSortOptions = ["default", "least", "most"];
export const downloadedFilterOptions = ["all", ...downloadedOptions];
