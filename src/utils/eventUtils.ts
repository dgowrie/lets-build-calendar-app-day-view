export interface EventItem {
  startTime: number | null;
  endTime: number | null;
  name: string;
  id: string;
}

export const clampHour = (hour: number): number => {
  return Math.max(0, Math.min(23, hour));
};

export const isHourOccupied = (events: EventItem[], hour: number): boolean => {
  return events.some(
    (evt) =>
      evt.startTime !== null &&
      evt.endTime !== null &&
      hour >= evt.startTime &&
      hour < evt.endTime
  );
};

export const findEventAtHour = (
  events: EventItem[],
  hour: number
): EventItem | undefined => {
  return events.find(
    (evt) =>
      evt.startTime !== null &&
      evt.endTime !== null &&
      hour >= evt.startTime &&
      hour < evt.endTime
  );
};

export const validateEvent = (
  startTime: number | null,
  endTime: number | null,
  name: string
): string | null => {
  if (startTime === null || endTime === null || !name.trim()) {
    return "Please fill all fields";
  }
  if (startTime >= endTime) {
    return "End time must be after start time";
  }
  return null;
};
