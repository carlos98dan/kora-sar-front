import { TIMELINE_END_HOUR, TIMELINE_START_HOUR } from "@/modules/calendario/constants/calendario";

const TOTAL_HOURS = TIMELINE_END_HOUR - TIMELINE_START_HOUR;

export const timeToHours = (time: string): number => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours + minutes / 60;
};

export const bookingLeftPercent = (startTime: string): number =>
  ((timeToHours(startTime) - TIMELINE_START_HOUR) / TOTAL_HOURS) * 100;

export const bookingWidthPercent = (startTime: string, endTime: string): number =>
  ((timeToHours(endTime) - timeToHours(startTime)) / TOTAL_HOURS) * 100;

export const timelineHours = (): number[] =>
  Array.from({ length: TOTAL_HOURS }, (_, index) => TIMELINE_START_HOUR + index);
