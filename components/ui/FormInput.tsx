import { Input } from "./input";
import { Label } from "./label";
import { Textarea } from "./textarea";

interface FormInputProps {
  label: string;
  name: string;
  required?: boolean;
  type?: string;
  min?: number;
  placeholder?: string;
  textarea?: boolean;
}

function FormInput({
  label,
  name,
  required = false,
  type = "text",
  min,
  placeholder,
  textarea = false,
}: FormInputProps) {
  return (
    <div className="grid gap-3">
      <Label htmlFor={name}>{label}</Label>
      {textarea ? (
        <Textarea id={name} name={name} placeholder={placeholder} />
      ) : (
        <Input
          id={name}
          name={name}
          required={required}
          type={type}
          min={min}
          placeholder={placeholder}
        />
      )}
    </div>
  );
}

export default FormInput;
