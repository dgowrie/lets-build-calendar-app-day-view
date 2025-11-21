import { describe, it, expect } from "vitest";
import {
  isHourOccupied,
  findEventAtHour,
  validateEvent,
  clampHour,
} from "./eventUtils";
import type { EventItem } from "./eventUtils";

describe("eventUtils", () => {
  describe("isHourOccupied", () => {
    it("should return true for hours within event range", () => {
      const events: EventItem[] = [
        { startTime: 2, endTime: 5, name: "Meeting", id: "1" },
      ];

      expect(isHourOccupied(events, 2)).toBe(true);
      expect(isHourOccupied(events, 3)).toBe(true);
      expect(isHourOccupied(events, 4)).toBe(true);
    });

    it("should return false for hour at endTime (exclusive)", () => {
      const events: EventItem[] = [
        { startTime: 2, endTime: 5, name: "Meeting", id: "1" },
      ];

      expect(isHourOccupied(events, 5)).toBe(false);
    });

    it("should return false for hours outside event range", () => {
      const events: EventItem[] = [
        { startTime: 2, endTime: 5, name: "Meeting", id: "1" },
      ];

      expect(isHourOccupied(events, 1)).toBe(false);
      expect(isHourOccupied(events, 6)).toBe(false);
    });

    it("should handle multiple events", () => {
      const events: EventItem[] = [
        { startTime: 2, endTime: 5, name: "Meeting", id: "1" },
        { startTime: 10, endTime: 12, name: "Lunch", id: "2" },
      ];

      expect(isHourOccupied(events, 3)).toBe(true);
      expect(isHourOccupied(events, 11)).toBe(true);
      expect(isHourOccupied(events, 8)).toBe(false);
    });

    it("should return false for empty events array", () => {
      expect(isHourOccupied([], 5)).toBe(false);
    });

    it("should handle events with null times", () => {
      const events: EventItem[] = [
        { startTime: null, endTime: null, name: "Invalid", id: "1" },
      ];

      expect(isHourOccupied(events, 5)).toBe(false);
    });
  });

  describe("findEventAtHour", () => {
    it("should find event at start hour", () => {
      const events: EventItem[] = [
        { startTime: 2, endTime: 5, name: "Meeting", id: "1" },
      ];

      const result = findEventAtHour(events, 2);
      expect(result).toEqual(events[0]);
    });

    it("should find event at middle hour", () => {
      const events: EventItem[] = [
        { startTime: 2, endTime: 5, name: "Meeting", id: "1" },
      ];

      const result = findEventAtHour(events, 3);
      expect(result).toEqual(events[0]);
    });

    it("should not find event at endTime hour", () => {
      const events: EventItem[] = [
        { startTime: 2, endTime: 5, name: "Meeting", id: "1" },
      ];

      const result = findEventAtHour(events, 5);
      expect(result).toBeUndefined();
    });

    it("should return undefined when no event at hour", () => {
      const events: EventItem[] = [
        { startTime: 2, endTime: 5, name: "Meeting", id: "1" },
      ];

      const result = findEventAtHour(events, 10);
      expect(result).toBeUndefined();
    });

    it("should find first matching event when multiple overlap", () => {
      const events: EventItem[] = [
        { startTime: 2, endTime: 5, name: "Meeting 1", id: "1" },
        { startTime: 3, endTime: 6, name: "Meeting 2", id: "2" },
      ];

      const result = findEventAtHour(events, 3);
      expect(result?.name).toBe("Meeting 1");
    });
  });

  describe("clampHour", () => {
    it("should clamp negative values to 0", () => {
      expect(clampHour(-1)).toBe(0);
      expect(clampHour(-10)).toBe(0);
    });

    it("should clamp values above 23 to 23", () => {
      expect(clampHour(24)).toBe(23);
      expect(clampHour(100)).toBe(23);
    });

    it("should return valid hours unchanged", () => {
      expect(clampHour(0)).toBe(0);
      expect(clampHour(12)).toBe(12);
      expect(clampHour(23)).toBe(23);
    });
  });

  describe("validateEvent", () => {
    it("should return error when startTime is null", () => {
      const error = validateEvent(null, 5, "Meeting");
      expect(error).toBe("Please fill all fields");
    });

    it("should return error when endTime is null", () => {
      const error = validateEvent(2, null, "Meeting");
      expect(error).toBe("Please fill all fields");
    });

    it("should return error when name is empty", () => {
      const error = validateEvent(2, 5, "");
      expect(error).toBe("Please fill all fields");
    });

    it("should return error when name is whitespace", () => {
      const error = validateEvent(2, 5, "   ");
      expect(error).toBe("Please fill all fields");
    });

    it("should return error when startTime >= endTime", () => {
      const error = validateEvent(5, 5, "Meeting");
      expect(error).toBe("End time must be after start time");
    });

    it("should return error when startTime > endTime", () => {
      const error = validateEvent(6, 5, "Meeting");
      expect(error).toBe("End time must be after start time");
    });

    it("should return null for valid event", () => {
      const error = validateEvent(2, 5, "Meeting");
      expect(error).toBeNull();
    });

    it("should return null for valid event with hour 0", () => {
      const error = validateEvent(0, 1, "Early Meeting");
      expect(error).toBeNull();
    });
  });
});
