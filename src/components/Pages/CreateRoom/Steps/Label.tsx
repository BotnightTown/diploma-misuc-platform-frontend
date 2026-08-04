interface LabelProps {
  children: React.ReactNode;
  required?: boolean;
  icon?: React.ReactNode;
}

const Label = ({ children, required, icon }: LabelProps) => {
  return (
    <div
      className="flex items-center gap-2 text-sm font-semibold text-white mb-3"
      style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
    >
      {icon && <span style={{ color: "var(--muted-foreground)" }}>{icon}</span>}
      {children}
      {required && <span style={{ color: "#EF4444" }}>*</span>}
    </div>
  );
};

export default Label;
