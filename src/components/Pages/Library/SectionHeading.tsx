const SectionHeading = ({ children }: { children: React.ReactNode }) => {
  return (
    <h2
      className="text-sm font-bold text-white mb-4"
      style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
    >
      {children}
    </h2>
  );
};

export default SectionHeading;
