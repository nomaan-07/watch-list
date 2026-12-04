import ClearFiltersButton from "@/components/ui/ClearFiltersButton";
import TableSelectFilter from "@/components/ui/TableSelectFilter";
import {
  seriesTypeFilterOptions,
  totalEpisodesSortOptions,
  watchedTimeSortOptions,
} from "@/constants";
import {
  EpisodeSortType,
  SeriesFilterType,
  WatchedTimeSortType,
} from "@/types";

interface CompletedTableControlsProps {
  typeFilter: SeriesFilterType;
  episodeSort: EpisodeSortType;
  watchedTimeSort: WatchedTimeSortType;
  hasFilter: boolean;
  onTypeFilterChange: (value: SeriesFilterType) => void;
  onEpisodeSortChange: (value: EpisodeSortType) => void;
  onWatchedTimeSortChange: (value: WatchedTimeSortType) => void;
  onReset: () => void;
}

function CompletedTableControls({
  typeFilter,
  episodeSort,
  watchedTimeSort,
  hasFilter,
  onTypeFilterChange,
  onEpisodeSortChange,
  onWatchedTimeSortChange,
  onReset,
}: CompletedTableControlsProps) {
  return (
    <div className="flex flex-wrap items-end gap-4">
      <TableSelectFilter
        label="total episodes"
        value={episodeSort}
        onValueChange={(value) =>
          onEpisodeSortChange((value ?? "default") as EpisodeSortType)
        }
        values={totalEpisodesSortOptions}
      />

      <TableSelectFilter
        label="type"
        value={typeFilter}
        onValueChange={(value) =>
          onTypeFilterChange((value ?? "default") as SeriesFilterType)
        }
        values={seriesTypeFilterOptions}
      />

      <TableSelectFilter
        label="watched time"
        value={watchedTimeSort}
        onValueChange={(value) =>
          onWatchedTimeSortChange((value ?? "default") as WatchedTimeSortType)
        }
        values={watchedTimeSortOptions}
      />

      <ClearFiltersButton hasFilter={hasFilter} onReset={onReset} />
    </div>
  );
}

export default CompletedTableControls;
