const pad = (value: number): string => String(value).padStart(2, "0");

export const toIsoDate = (date: Date): string =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const todayIsoDate = (): string => toIsoDate(new Date());

export const shiftIsoDate = (isoDate: string, days: number): string => {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(year, month - 1, day + days);
  return toIsoDate(date);
};

export const formatIsoDate = (isoDate: string): string => {
  const [year, month, day] = isoDate.split("-").map(Number);
  const formatted = new Intl.DateTimeFormat("es", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(year, month - 1, day));

  return formatted.replace(/\.$/, "");
};
