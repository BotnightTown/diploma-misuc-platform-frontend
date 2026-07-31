interface FieldProps {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  required?: boolean;
  minLength?: number;
}

export default function Field({ label, name, type, placeholder, required, minLength }: FieldProps) {
  return (
    <div>
      <label
        className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-(--muted-foreground)"
        htmlFor={name}
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        minLength={minLength}
        className="w-full rounded-xl border bg-black/20 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 border-(--sidebar-border) focus:border-(--primary) focus:outline-none focus:ring-1 focus:ring-(--primary) transition-all"
      />
    </div>
  );
}
