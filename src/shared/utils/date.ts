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

export const startOfWeekIso = (isoDate: string): string => {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  const offsetToMonday = (date.getDay() + 6) % 7;
  return shiftIsoDate(isoDate, -offsetToMonday);
};

export const weekIsoDates = (isoDate: string): string[] => {
  const monday = startOfWeekIso(isoDate);
  return Array.from({ length: 7 }, (_, index) => shiftIsoDate(monday, index));
};

export const formatWeekRange = (isoDate: string): string => {
  const [startYear, startMonth, startDay] = startOfWeekIso(isoDate).split("-").map(Number);
  const [endYear, endMonth, endDay] = shiftIsoDate(startOfWeekIso(isoDate), 6).split("-").map(Number);
  const start = new Date(startYear, startMonth - 1, startDay);
  const end = new Date(endYear, endMonth - 1, endDay);
  const monthFormat = new Intl.DateTimeFormat("es", { day: "numeric", month: "short", year: "numeric" });

  return `${start.getDate()} – ${monthFormat.format(end).replace(/\.$/, "")}`;
};

export const weekdayShortLabel = (isoDate: string): string => {
  const [year, month, day] = isoDate.split("-").map(Number);
  const weekday = new Intl.DateTimeFormat("es", { weekday: "short" })
    .format(new Date(year, month - 1, day))
    .replace(/\.$/, "");

  return weekday.charAt(0).toUpperCase() + weekday.slice(1);
};

export const dayOfMonth = (isoDate: string): string => String(Number(isoDate.split("-")[2]));
