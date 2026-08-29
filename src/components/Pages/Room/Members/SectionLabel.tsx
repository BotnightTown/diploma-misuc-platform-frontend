const SectionLabel = ({ label }: { label: string }) => {
  return (
    <div
      className="text-[10px] font-semibold tracking-widest uppercase px-2 py-1 mt-2"
      style={{ color: "rgba(184,188,200,0.4)" }}
    >
      {label}
    </div>
  );
};

export default SectionLabel;
