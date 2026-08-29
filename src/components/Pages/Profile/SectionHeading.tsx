const SectionHeading = ({
  children,
  icon,
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
}) => {
  return (
    <h2
      className="flex items-center gap-2 text-sm font-bold text-white mb-4"
      style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
    >
      {icon}
      {children}
    </h2>
  );
};

export default SectionHeading;
