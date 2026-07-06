interface TextareaFieldProps {
  label: string;
  name: string;
  placeholder: string;
  required?: boolean;
  minLength?: number;
  rows?: number;
}

export default function TextareaField({
  label,
  name,
  placeholder,
  required,
  minLength,
  rows = 3,
}: TextareaFieldProps) {
  return (
    <div>
      <label className="mb-1.5 block text-sm text-muted" htmlFor={name}>
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        placeholder={placeholder}
        required={required}
        minLength={minLength}
        rows={rows}
        className="w-full resize-none rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-faint focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
      />
    </div>
  );
}
