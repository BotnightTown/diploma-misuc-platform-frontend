const EmptyState = ({ query }: { query: string }) => {
  return (
    <div className="py-24 flex flex-col items-center gap-3 text-center">
      <div className="text-4xl">🎵</div>
      <p className="font-semibold text-white">No rooms found</p>
      <p
        className="text-sm"
        style={{ color: "var(--muted-foreground)" }}
      >
        {query ? `Nothing matching "${query}"` : "No public rooms are live right now"}
      </p>
    </div>
  );
};

export default EmptyState;
