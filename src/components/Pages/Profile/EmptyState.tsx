const EmptyState = ({ message }: { message: string }) => {
  return (
    <p
      className="text-sm py-6 text-center"
      style={{ color: "var(--muted-foreground)" }}
    >
      {message}
    </p>
  );
};

export default EmptyState;
