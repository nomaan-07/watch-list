import ClearFiltersButton from "@/components/ui/ClearFiltersButton";
import TableSelectFilter from "@/components/ui/TableSelectFilter";
import {
  downloadedFilterOptions,
  episodeDurationSortOptions,
  progressSortOptions,
  releaseStatusFilterOptions,
  remainingEpisodesSortOptions,
  remainingTimeSortOptions,
  seriesTypeFilterOptions,
} from "@/constants";
import {
  DownloadedFilterType,
  EpisodeDurationSortType,
  EpisodeSortType,
  ProgressSortType,
  ReleaseStatusFilterType,
  RemainingTimeSortType,
  SeriesFilterType,
} from "@/types";

interface CurrentlyWatchingTableProps {
  downloadedFilter: DownloadedFilterType;
  typeFilter: SeriesFilterType;
  remainingEpisodeSort: EpisodeSortType;
  releaseStatusFilter: ReleaseStatusFilterType;
  episodeDurationSort: EpisodeDurationSortType;
  remainingTimeSort: RemainingTimeSortType;
  progressSort: ProgressSortType;
  hasFilter: boolean;
  onTypeFilterChange: (value: SeriesFilterType) => void;
  onDownloadedFilterChange: (value: DownloadedFilterType) => void;
  onRemainingEpisodeSortChange: (value: EpisodeSortType) => void;
  onReleaseStatusFilterChange: (value: ReleaseStatusFilterType) => void;
  onEpisodeDurationSortChange: (value: EpisodeDurationSortType) => void;
  onRemainingTimeSortChange: (value: RemainingTimeSortType) => void;
  onProgressSortChange: (value: ProgressSortType) => void;
  onReset: () => void;
}

function CurrentlyWatchingTable({
  downloadedFilter,
  remainingEpisodeSort,
  releaseStatusFilter,
  episodeDurationSort,
  remainingTimeSort,
  typeFilter,
  progressSort,
  hasFilter,
  onDownloadedFilterChange,
  onRemainingEpisodeSortChange,
  onReleaseStatusFilterChange,
  onEpisodeDurationSortChange,
  onRemainingTimeSortChange,
  onTypeFilterChange,
  onProgressSortChange,
  onReset,
}: CurrentlyWatchingTableProps) {
  return (
    <div className="flex flex-wrap items-end gap-4">
      <TableSelectFilter
        label="downloaded"
        value={downloadedFilter}
        onValueChange={(value) =>
          onDownloadedFilterChange((value ?? "all") as DownloadedFilterType)
        }
        values={downloadedFilterOptions}
      />

      <TableSelectFilter
        label="remaining episode"
        value={remainingEpisodeSort}
        onValueChange={(value) =>
          onRemainingEpisodeSortChange((value ?? "default") as EpisodeSortType)
        }
        values={remainingEpisodesSortOptions}
      />

      <TableSelectFilter
        label="release status"
        value={releaseStatusFilter}
        onValueChange={(value) =>
          onReleaseStatusFilterChange(
            (value ?? "all") as ReleaseStatusFilterType,
          )
        }
        values={releaseStatusFilterOptions}
      />

      <TableSelectFilter
        label="episode duration"
        value={episodeDurationSort}
        onValueChange={(value) =>
          onEpisodeDurationSortChange(
            (value ?? "default") as EpisodeDurationSortType,
          )
        }
        values={episodeDurationSortOptions}
      />

      <TableSelectFilter
        label="remaining time"
        value={remainingTimeSort}
        onValueChange={(value) =>
          onRemainingTimeSortChange(
            (value ?? "default") as RemainingTimeSortType,
          )
        }
        values={remainingTimeSortOptions}
      />

      <TableSelectFilter
        label="type"
        value={typeFilter}
        onValueChange={(value) =>
          onTypeFilterChange((value ?? "all") as SeriesFilterType)
        }
        values={seriesTypeFilterOptions}
      />

      <TableSelectFilter
        label="progress"
        value={progressSort}
        onValueChange={(value) =>
          onProgressSortChange((value ?? "default") as ProgressSortType)
        }
        values={progressSortOptions}
      />

      <ClearFiltersButton hasFilter={hasFilter} onReset={onReset} />
    </div>
  );
}

export default CurrentlyWatchingTable;
