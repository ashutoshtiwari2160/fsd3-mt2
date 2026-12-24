import { deleteEvent } from "../services/event.service";

export default function EventList({ events, onDeleted }) {
  const remove = async (event) => {
    if (!window.confirm(`Delete "${event.title}"?`)) return;
    await deleteEvent(event._id);
    onDeleted();
  };

  if (!events.length) return <p className="empty">No events available.</p>;

  return (
    <div className="event-grid">
      {events.map((event) => (
        <article className="card event-card" key={event._id}>
          <span className="category">{event.category}</span>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <div className="event-details">
            <span><b>Venue:</b> {event.venue}</span>
            <span><b>Date:</b> {new Date(event.eventDate).toLocaleString()}</span>
            <span><b>Capacity:</b> {event.maxParticipants}</span>
          </div>
          <button className="danger" onClick={() => remove(event)}>Delete</button>
        </article>
      ))}
    </div>
  );
}
