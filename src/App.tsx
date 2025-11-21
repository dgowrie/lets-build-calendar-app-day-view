import React from "react";
import {
  type EventItem,
  findEventAtHour,
  validateEvent,
  clampHour,
} from "./utils/eventUtils";

interface HeaderProps {
  startTime: number | null;
  endTime: number | null;
  name: string;
  id: string;
  onStartTimeChange: (time: number) => void;
  onEndTimeChange: (time: number) => void;
  onNameChange: (name: string) => void;
  onSave: () => void;
  onDelete?: () => void;
}

interface EventsViewProps {
  events: EventItem[];
  onCellClick: (hour: number) => void;
  onEventClick: (event: EventItem) => void;
}

const HOURS = Array.from({ length: 24 }, (_, i) => i);
const PIXELS_PER_HOUR = 60;
const EVENT_PADDING = 8;

/**
 * Calculate the height of an event block based on its duration
 * Accounts for padding to ensure proper layout across hour cell blocks
 */
const calculateEventHeight = (startTime: number, endTime: number): number => {
  const durationInHours = endTime - startTime;
  return durationInHours * PIXELS_PER_HOUR - 2 * EVENT_PADDING;
};

const Header = ({
  startTime,
  endTime,
  name,
  id,
  onStartTimeChange,
  onEndTimeChange,
  onNameChange,
  onSave,
  onDelete,
}: HeaderProps) => {
  const handleStartChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onStartTimeChange(clampHour(Number(e.target.value)));
  };

  const handleEndChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onEndTimeChange(clampHour(Number(e.target.value)));
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onNameChange(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave();
  };
  return (
    <div>
      <h2>Event Entry</h2>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", gap: "8px", alignItems: "flex-end" }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label htmlFor="startTime">Start Time</label>
          <input
            onChange={handleStartChange}
            type="number"
            id="startTime"
            placeholder="Start (0-23)"
            min="0"
            max="23"
            value={startTime ?? ""}
            style={{ width: "100px" }}
            required
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label htmlFor="endTime">End Time</label>
          <input
            onChange={handleEndChange}
            type="number"
            id="endTime"
            placeholder="End (0-23)"
            min="0"
            max="23"
            value={endTime ?? ""}
            style={{ width: "100px" }}
            required
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label htmlFor="name">Event Name</label>
          <input
            onChange={handleNameChange}
            type="text"
            id="name"
            placeholder="Event name"
            value={name}
            style={{ minWidth: "200px" }}
            required
          />
        </div>
        <button type="submit">Save</button>
        {onDelete && (
          <button type="button" onClick={onDelete}>
            Delete
          </button>
        )}
      </form>
    </div>
  );
};

const EventsView = ({ events, onCellClick, onEventClick }: EventsViewProps) => {
  return (
    <div>
      <h2>Day View</h2>
      <div>
        {HOURS.map((hour) => {
          const eventAtHour = findEventAtHour(events, hour);
          const isStartHour = eventAtHour?.startTime === hour;

          return (
            <div
              key={hour}
              style={{
                display: "flex",
                borderBottom: "1px solid #ccc",
                minHeight: "60px",
              }}
            >
              <div
                style={{
                  width: "80px",
                  padding: "8px",
                  fontWeight: "bold",
                  display: "flex",
                  alignItems: "flex-start",
                }}
              >
                {hour}:00
              </div>
              <div
                onClick={() => !eventAtHour && onCellClick(hour)}
                style={{
                  flex: 1,
                  cursor: eventAtHour ? "default" : "pointer",
                  padding: "8px",
                  position: "relative",
                }}
              >
                {eventAtHour && isStartHour && (
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      onEventClick(eventAtHour);
                    }}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: "8px",
                      right: "8px",
                      backgroundColor: "#3b82f6",
                      color: "white",
                      padding: `${EVENT_PADDING}px`,
                      borderRadius: "4px",
                      height: `${calculateEventHeight(eventAtHour.startTime!, eventAtHour.endTime!)}px`,
                      cursor: "pointer",
                      zIndex: 1,
                    }}
                  >
                    {eventAtHour.name}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const DayViewCalendar = () => {
  const [events, setEvents] = React.useState<EventItem[]>([]);

  const [startTime, setStartTime] = React.useState<number | null>(null);

  const [endTime, setEndTime] = React.useState<number | null>(null);

  const [name, setName] = React.useState<string>("");

  const [id, setId] = React.useState<string>("");

  const today = new Date();
  const dateString = today.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const clearForm = () => {
    setStartTime(null);
    setEndTime(null);
    setName("");
    setId("");
  };

  const handleSave = () => {
    // Validation
    const error = validateEvent(startTime, endTime, name);
    if (error) {
      alert(error);
      return;
    }

    if (id) {
      // Update existing event
      setEvents(
        events.map((evt) =>
          evt.id === id ? { startTime, endTime, name, id } : evt
        )
      );
    } else {
      // Create new event
      const newEvent: EventItem = {
        startTime,
        endTime,
        name,
        id: Date.now().toString(),
      };
      setEvents([...events, newEvent]);
    }

    // Clear form after save
    clearForm();
  };

  const handleDelete = () => {
    setEvents(events.filter((evt) => evt.id !== id));
    clearForm();
  };

  const handleCellClick = (hour: number) => {
    setStartTime(hour);
  };

  const handleEventClick = (event: EventItem) => {
    setStartTime(event.startTime);
    setEndTime(event.endTime);
    setName(event.name);
    setId(event.id);
  };

  return (
    <>
      <h1>{dateString}</h1>
      <Header
        startTime={startTime}
        endTime={endTime}
        name={name}
        id={id}
        onStartTimeChange={setStartTime}
        onEndTimeChange={setEndTime}
        onNameChange={setName}
        onSave={handleSave}
        onDelete={id ? handleDelete : undefined}
      />
      <EventsView
        events={events}
        onCellClick={handleCellClick}
        onEventClick={handleEventClick}
      />
    </>
  );
};

const App = () => {
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
      <DayViewCalendar />
    </main>
  );
};

export default App;
