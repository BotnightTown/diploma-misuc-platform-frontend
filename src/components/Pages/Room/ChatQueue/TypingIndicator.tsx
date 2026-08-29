const TypingIndicator = () => {
  return (
    <div
      className="px-4 py-1.5 flex items-center gap-2"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <img
        src="https://images.unsplash.com/photo-1494790108755-2616b612b829?w=40&h=40&fit=crop"
        alt=""
        className="w-4 h-4 rounded-full"
      />
      <div className="flex gap-1 items-center">
        {[0, 0.15, 0.3].map((delay, i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full"
            style={{
              background: "var(--muted-foreground)",
              animation: `pulse-live 1s ease-in-out ${delay}s infinite`,
            }}
          />
        ))}
      </div>
      <span
        className="text-[10px]"
        style={{ color: "var(--muted-foreground)" }}
      >
        Jordan is typing…
      </span>
    </div>
  );
};

export default TypingIndicator;
