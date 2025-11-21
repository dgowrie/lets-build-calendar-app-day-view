import React from "react";

interface EventItem {
  startTime: number | null;
  endTime: number | null;
  name: string;
  id: string;
}

const HOURS = Array.from({ length: 24 }, (_, i) => i);

const Header = ({
  startTime,
  endTime,
  name,
  id,
  handleStartTimeChange,
}: EventItem) => {
  return (
    <div>
      <h2>Event Entry</h2>
      <form>
        <input
          onChange={handleStartTimeChange}
          type="text"
          id="startTime"
          value={startTime || ""}
        />
        <input type="text" id="endTime" value={endTime || ""} />
        <input type="text" id="name" value={name || ""} />
        <button type="submit">Save</button>
      </form>
    </div>
  );
};

const EventsView = ({ events }: Array<EventItem>) => {
  return (
    <div>
      <h2>Day View</h2>
      {HOURS.map((hour, i) => {
        return <div>{i + 1} hour cell</div>;
      })}
    </div>
  );
};

const DayViewCalendar = () => {
  const [events, setEvents] = React.useState<Array<EventItem>>();

  const [startTime, setStartTime] = React.useState<number | null>(null);

  const [endTime, setEndTime] = React.useState<number | null>(null);

  const [name, setName] = React.useState<string>("");

  const [id, setId] = React.useState<string>("");

  const handleStartTimeChange = (time: number) => {
    setStartTime(time);
  };

  return (
    <>
      <Header
        startTime={startTime}
        endTime={endTime}
        name={name}
        id={id}
        handleStartTimeChange={}
      />
      <EventsView />
    </>
  );
};

const App: React.FC = () => {
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
      <DayViewCalendar />
    </main>
  );
};

export default App;
