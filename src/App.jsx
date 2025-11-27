import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Departments from './pages/Departments';
import Doctors from './pages/Doctors';
import Contact from './pages/Contact';
import PatientFacingApplications from './pages/PatientFacingApplications'; // ✅ Add this import
import ClinicalApplications from './pages/ClinicalApplications'; // Add this import
import HospitalOperations from './pages/HospitalOperations';

function App() {
  return (
    <Router>
      <div> 
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/departments" element={<Departments/>} />
          <Route path="/doctors" element={<Doctors/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/patient-facing-applications" element={<PatientFacingApplications />} /> {/* ✅ Add this Route */}
          <Route path="/clinical-applications" element={<ClinicalApplications />} /> {/* Add this Route */}
          <Route path="/hospital-management" element={<HospitalOperations />} /> {/* Add this Route */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
