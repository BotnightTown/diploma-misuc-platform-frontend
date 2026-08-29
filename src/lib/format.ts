export const formatDateShort = (isoString: Date | string | null | undefined): string => {
  if (!isoString) return "—";
  const date = new Date(String(isoString));
  if (isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("uk-UA", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
};
