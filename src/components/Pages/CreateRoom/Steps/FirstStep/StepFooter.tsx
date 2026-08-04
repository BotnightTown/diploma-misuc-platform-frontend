interface StepFooterProps {
  onBack?: () => void;
  onNext: () => void;
  disabled: boolean;
  accent: string;
  label: string;
}

const StepFooter = ({ onBack, onNext, disabled, accent, label }: StepFooterProps) => {
  return (
    <div className="flex items-center gap-3 pt-2">
      {onBack && (
        <button
          onClick={onBack}
          className="px-5 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-80 cursor-pointer"
          style={{ background: "var(--secondary)", color: "var(--muted-foreground)" }}
        >
          Back
        </button>
      )}
      <button
        onClick={onNext}
        disabled={disabled}
        className="flex-1 py-3 rounded-xl font-semibold text-white transition-all hover:opacity-90 disabled:opacity-40 cursor-pointer"
        style={{
          background: disabled ? "var(--secondary)" : `linear-gradient(135deg, ${accent}, #FF4D8D)`,
          fontFamily: "Plus Jakarta Sans, sans-serif",
          fontSize: "15px",
          color: disabled ? "var(--muted-foreground)" : "white",
        }}
      >
        {label}
      </button>
    </div>
  );
};

export default StepFooter;
