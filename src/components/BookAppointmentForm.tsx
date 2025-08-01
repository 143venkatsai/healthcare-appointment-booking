import React, { useState } from "react";
import { Doctor } from "../data/doctors";

interface Props {
  doctor: Doctor;
  onClose: () => void;
}
const BookAppointmentForm: React.FC<Props> = ({ doctor, onClose }) => {
  const [patientName, setPatientName] = useState("");
  const [email, setEmail] = useState("");
  const [slot, setSlot] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !email || !slot) {
      setError("Please fill all fields.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Invalid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-10 px-6">
        <div className="bg-white p-8 rounded shadow-md max-w-md w-full">
          <h3 className="text-xl font-bold mb-4 text-green-700">
            Appointment Confirmed!
          </h3>
          <p className="mb-2">
            <strong>Doctor:</strong> {doctor.name}
          </p>
          <p className="mb-2">
            <strong>Date & Time:</strong> {new Date(slot).toLocaleString()}
          </p>
          <p className="mb-2">
            <strong>Patient:</strong> {patientName}
          </p>
          <button
            onClick={onClose}
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-600 transition"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-10 px-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md max-w-md w-full relative"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-800 text-xl"
        >
          &times;
        </button>
        <h3 className="text-lg font-bold mb-2">
          Book Appointment with {doctor.name}
        </h3>
        {error && (
          <div className="mb-2 bg-red-100 text-red-700 px-2 py-1 rounded">
            {error}
          </div>
        )}
        <input
          className="block w-full border rounded p-2 mb-2"
          placeholder="Patient Name"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
        />
        <input
          className="block w-full border rounded p-2 mb-2"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <select
          className="block w-full border rounded p-2 mb-2"
          value={slot}
          onChange={(e) => setSlot(e.target.value)}
        >
          <option value="">-- Select Date & Time --</option>
          {doctor.availabilitySlots.map((s) => (
            <option key={s} value={s}>
              {new Date(s).toLocaleString()}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded mt-2"
        >
          Confirm Appointment
        </button>
      </form>
    </div>
  );
};

export default BookAppointmentForm;
