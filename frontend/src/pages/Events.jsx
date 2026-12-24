import { useCallback, useEffect, useState } from "react";
import EventForm from "../components/EventForm";
import EventList from "../components/EventList";
import { getEvents } from "../services/event.service";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");

  const loadEvents = useCallback(() => {
    getEvents().then(setEvents).catch(console.error);
  }, []);

  useEffect(loadEvents, [loadEvents]);

  const filtered = events.filter((event) =>
    event.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Event management</p>
          <h1>Manage Events</h1>
        </div>
      </div>
      <div className="events-layout">
        <EventForm onAdded={loadEvents} />
        <div className="event-list-panel">
          <div className="list-toolbar">
            <h2>Available Events</h2>
            <input
              type="search"
              placeholder="Search by title"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <EventList events={filtered} onDeleted={loadEvents} />
        </div>
      </div>
    </section>
  );
}
