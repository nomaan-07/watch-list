import { EraserIcon, SearchIcon } from "lucide-react";
import { Input } from "./input";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <div className="relative w-52 sm:w-90">
      <SearchIcon className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />

      <Input
        type="text"
        className="px-9"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name..."
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="text-muted-foreground absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer p-1 transition-colors hover:text-rose-400"
          aria-label="Clear search"
        >
          <EraserIcon className="size-4" />
        </button>
      )}
    </div>
  );
}

export default SearchInput;
