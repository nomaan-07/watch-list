import { cn } from "cn";
import { Label } from "./label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

interface TableSelectFilterProps {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  values: string[];
}

function TableSelectFilter({
  label,
  value,
  onValueChange,
  values,
}: TableSelectFilterProps) {
  return (
    <div className="grid gap-2">
      <Label className="capitalize">{label}</Label>
      <Select
        value={value}
        onValueChange={(value) => onValueChange(value ?? "")}
      >
        <SelectTrigger
          className={cn(
            "w-44",
            value !== "all" &&
              value !== "default" &&
              "border-foreground/30 bg-muted/50",
          )}
        >
          <SelectValue className="capitalize">{value}</SelectValue>
        </SelectTrigger>

        <SelectContent alignItemWithTrigger={false}>
          {values.map((item) => (
            <SelectItem key={item} value={item} className="capitalize">
              {item}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export default TableSelectFilter;
