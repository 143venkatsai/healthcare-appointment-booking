import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DoctorListPage from "./pages/DoctorListPage";
import DoctorProfilePage from "./pages/DoctorProfilePage";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">
            Healthcare Appointment Booking
          </h1>
          <Routes>
            <Route path="/" element={<DoctorListPage />} />
            <Route path="/doctor/:id" element={<DoctorProfilePage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
export default App;
