import { Label } from "./label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

interface FormSelectProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onValueChange: (value: string) => void;
  options: string[];
}

function FormSelect({
  id,
  label,
  placeholder,
  value,
  onValueChange,
  options,
}: FormSelectProps) {
  return (
    <div className="grid gap-3">
      <Label htmlFor={id} className="capitalize">
        {label}
      </Label>
      <Select
        value={value}
        onValueChange={(value) => onValueChange(value ?? "")}
      >
        <SelectTrigger id={id}>
          <SelectValue placeholder={placeholder} className="capitalize" />
        </SelectTrigger>

        <SelectContent alignItemWithTrigger={false}>
          {options.map((option) => (
            <SelectItem key={option} value={option} className="capitalize">
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export default FormSelect;
