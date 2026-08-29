import React from "react";

const Empty = ({ message }: { message: string }) => {
  return (
    <p
      className="text-sm py-6"
      style={{ color: "var(--muted-foreground)" }}
    >
      {message}
    </p>
  );
};

export default Empty;
