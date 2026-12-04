import { RotateCcwIcon } from "lucide-react";
import { Button } from "./button";

interface ClearFiltersButtonProps {
  hasFilter: boolean;
  onReset: () => void;
}

function ClearFiltersButton({ hasFilter, onReset }: ClearFiltersButtonProps) {
  if (!hasFilter) return null;

  return (
    <Button
      variant="outline"
      size="icon"
      aria-label="Reset filters"
      onClick={onReset}
    >
      <RotateCcwIcon />
    </Button>
  );
}

export default ClearFiltersButton;
