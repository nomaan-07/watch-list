import SearchInput from "./SearchInput";

interface SeriesSearchBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  count: number;
}

function SeriesSearchBar({
  search,
  onSearchChange,
  count,
}: SeriesSearchBarProps) {
  return (
    <div className="flex items-end justify-between">
      <SearchInput value={search} onChange={onSearchChange} />
      <span className="text-muted-foreground">{count} series</span>
    </div>
  );
}

export default SeriesSearchBar;
