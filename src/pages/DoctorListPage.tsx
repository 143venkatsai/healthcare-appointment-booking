import React, { useState } from "react";
import { Link } from "react-router-dom";
import { doctors } from "../data/doctors";

const DoctorListPage: React.FC = () => {
  const [search, setSearch] = useState("");
  const filtered = doctors.filter(
    (doc) =>
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div>
      <input
        className="w-full p-2 mb-6 border rounded"
        placeholder="Search doctors by name or specialization"
        value={search}
        type="search"
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map((doc) => (
          <Link key={doc.id} to={`/doctor/${doc.id}`}>
            <div className="flex items-center bg-white rounded shadow p-4 hover:shadow-lg transition">
              <img
                src={doc.profileImage}
                alt={doc.name}
                className="w-20 h-20 rounded-full object-cover mr-6"
              />
              <div>
                <div className="font-semibold text-lg">{doc.name}</div>
                <div className="text-gray-600">{doc.specialization}</div>
                <span
                  className={`inline-block mt-2 px-3 py-1 rounded-full text-xs ${
                    doc.available
                      ? "bg-green-200 text-green-800"
                      : "bg-red-200 text-red-800"
                  }`}
                >
                  {doc.available ? "Available" : "Unavailable"}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
      {!filtered.length && (
        <div className="text-center text-lg text-gray-400 mt-4">
          No doctors found.
        </div>
      )}
    </div>
  );
};
export default DoctorListPage;
