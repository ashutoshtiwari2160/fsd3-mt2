import RegistrationForm from "../components/RegistrationForm";

export default function Register() {
  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Student registration</p>
          <h1>Register for an Event</h1>
        </div>
      </div>
      <div className="single-form">
        <RegistrationForm onRegistered={() => {}} />
      </div>
    </section>
  );
}
