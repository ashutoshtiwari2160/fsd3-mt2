import { useState } from "react";
import { createEvent } from "../services/event.service";

const initialState = {
  title: "",
  description: "",
  category: "Workshop",
  venue: "",
  eventDate: "",
  maxParticipants: ""
};

export default function EventForm({ onAdded }) {
  const [form, setForm] = useState(initialState);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const change = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      await createEvent({
        ...form,
        maxParticipants: Number(form.maxParticipants)
      });
      setForm(initialState);
      setMessage("Event added successfully.");
      onAdded();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card form-grid" onSubmit={submit}>
      <h2>Add New Event</h2>
      <label>
        Title
        <input name="title" value={form.title} onChange={change} required />
      </label>
      <label>
        Description
        <textarea name="description" value={form.description} onChange={change} required />
      </label>
      <label>
        Category
        <select name="category" value={form.category} onChange={change}>
          <option>Workshop</option>
          <option>Seminar</option>
          <option>Hackathon</option>
          <option>Competition</option>
        </select>
      </label>
      <label>
        Venue
        <input name="venue" value={form.venue} onChange={change} required />
      </label>
      <label>
        Event Date
        <input type="datetime-local" name="eventDate" value={form.eventDate} onChange={change} required />
      </label>
      <label>
        Maximum Participants
        <input type="number" min="1" name="maxParticipants" value={form.maxParticipants} onChange={change} required />
      </label>
      <button className="primary" disabled={loading}>
        {loading ? "Adding..." : "Add Event"}
      </button>
      {message && <p className="message">{message}</p>}
    </form>
  );
}
