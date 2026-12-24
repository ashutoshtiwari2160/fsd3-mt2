import { useEffect, useState } from "react";
import { getEvents } from "../services/event.service";
import { createRegistration } from "../services/registration.service";

const initialState = {
  studentName: "",
  rollNumber: "",
  email: "",
  department: "",
  eventId: ""
};

export default function RegistrationForm({ onRegistered }) {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(initialState);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getEvents().then(setEvents).catch((error) => setMessage(error.message));
  }, []);

  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    setMessage("");
    try {
      await createRegistration(form);
      setForm(initialState);
      setMessage("Registration completed successfully.");
      onRegistered();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <form className="card form-grid" onSubmit={submit}>
      <h2>Student Registration</h2>
      <label>
        Student Name
        <input name="studentName" value={form.studentName} onChange={change} required />
      </label>
      <label>
        Roll Number
        <input name="rollNumber" value={form.rollNumber} onChange={change} required />
      </label>
      <label>
        Email
        <input type="email" name="email" value={form.email} onChange={change} required />
      </label>
      <label>
        Department
        <input name="department" value={form.department} onChange={change} required />
      </label>
      <label>
        Event
        <select name="eventId" value={form.eventId} onChange={change} required>
          <option value="">Select an event</option>
          {events.map((event) => (
            <option key={event._id} value={event._id}>{event.title}</option>
          ))}
        </select>
      </label>
      <button className="primary" disabled={!events.length}>Register Student</button>
      {message && <p className="message">{message}</p>}
    </form>
  );
}
