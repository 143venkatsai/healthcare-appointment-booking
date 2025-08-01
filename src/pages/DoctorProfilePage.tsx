import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { doctors, Doctor } from "../data/doctors";
import BookAppointmentForm from "../components/BookAppointmentForm";
const DoctorProfilePage: React.FC = () => {
  const { id } = useParams();
  const doctor: Doctor | undefined = doctors.find((d) => d.id === Number(id));
  const [showForm, setShowForm] = useState(false);

  if (!doctor) return <div>Doctor not found.</div>;

  return (
    <div>
      <Link to="/" className="inline-block text-blue-600 underline mb-4">
        &larr; Back
      </Link>
      <div className="bg-white p-6 rounded shadow flex flex-col md:flex-row items-center">
        <img
          src={doctor.profileImage}
          alt={doctor.name}
          className="w-28 h-28 rounded-full object-cover mb-4 md:mb-0 md:mr-6"
        />
        <div>
          <h2 className="text-2xl font-bold">{doctor.name}</h2>
          <div className="text-gray-600 mb-2">{doctor.specialization}</div>
          <div className="mb-4">{doctor.bio}</div>
          <div className="mb-4">
            <strong>Availability:</strong>{" "}
            {doctor.available && doctor.availabilitySlots.length > 0 ? (
              <ul>
                {doctor.availabilitySlots.map((slot) => (
                  <li key={slot} className="text-sm">
                    {new Date(slot).toLocaleString()}
                  </li>
                ))}
              </ul>
            ) : (
              <span className="text-red-500">Not available</span>
            )}
          </div>
          {doctor.available && doctor.availabilitySlots.length > 0 && (
            <button
              className="mt-2 bg-blue-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-700 transition"
              onClick={() => setShowForm(true)}
            >
              Book Appointment
            </button>
          )}
        </div>
      </div>
      {showForm && (
        <BookAppointmentForm
          doctor={doctor}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
};
export default DoctorProfilePage;
