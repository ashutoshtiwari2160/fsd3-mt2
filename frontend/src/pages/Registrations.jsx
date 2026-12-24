import { useCallback, useEffect, useState } from "react";
import { getRegistrations } from "../services/registration.service";

export default function Registrations() {
  const [registrations, setRegistrations] = useState([]);

  const loadRegistrations = useCallback(() => {
    getRegistrations().then(setRegistrations).catch(console.error);
  }, []);

  useEffect(loadRegistrations, [loadRegistrations]);

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Student registration</p>
          <h1>Register and View Students</h1>
        </div>
      </div>
      <div className="card table-card">
        <h2>Registered Students</h2>
        {registrations.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Roll Number</th>
                  <th>Department</th>
                  <th>Email</th>
                  <th>Event</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map((registration) => (
                  <tr key={registration._id}>
                    <td>{registration.studentName}</td>
                    <td>{registration.rollNumber}</td>
                    <td>{registration.department}</td>
                    <td>{registration.email}</td>
                    <td>
                      {registration.eventId?.title || "Event unavailable"}
                      {registration.eventId?.venue
                        ? ` - ${registration.eventId.venue}`
                        : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="empty">No registrations yet.</p>
        )}
      </div>
    </section>
  );
}
