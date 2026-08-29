const Stat = ({ value, label }: { value: number; label: string }) => {
  return (
    <div>
      <span
        className="text-lg font-extrabold text-white"
        style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
      >
        {value}
      </span>
      <span
        className="text-sm ml-1.5"
        style={{ color: "var(--muted-foreground)" }}
      >
        {label}
      </span>
    </div>
  );
};

export default Stat;
