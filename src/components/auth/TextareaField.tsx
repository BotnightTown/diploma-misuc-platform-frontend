interface TextareaFieldProps {
  label: string;
  name: string;
  placeholder: string;
  required?: boolean;
  minLength?: number;
  rows?: number;
}

export default function TextareaField({ label, name, placeholder, rows = 3 }: TextareaFieldProps) {
  return (
    <div>
      <label
        className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-(--muted-foreground)"
        htmlFor={name}
      >
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={rows}
        placeholder={placeholder}
        className="w-full rounded-xl border bg-black/20 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 border-(--sidebar-border) focus:border-(--primary) focus:outline-none focus:ring-1 focus:ring-(--primary) transition-all resize-none"
      />
    </div>
  );
}
