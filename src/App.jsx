import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import HomePage from '../src/pages/HomePage';
import OnboardingPage from '../src/pages/OnboardingPage';
import RegisterPatient from '../src/pages/RegisterPatient';
import RegisterDoctor from '../src/pages/RegisterDoctor';
import RegisterLab from '../src/pages/RegisterLab';
import RegisterChemist from '../src/pages/RegisterChemist';
import PatientDashboard from '../src/pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import LabDashboard from './pages/LabDashboard';
import PharmacyDashboard from './pages/PharmacyDashboard';

function App() {
 

  return (
    <Routes>
      {/* Default route → Homepage */}
      <Route path="/" element={<HomePage />} />

      {/* Signup route → OnboardingPage */}
      <Route path="/signup" element={<OnboardingPage />} />

         <Route path="/register/patient" element={<RegisterPatient />} />

         <Route path="/register/doctor" element={<RegisterDoctor />} />

         <Route path="/register/lab" element={<RegisterLab />} />

         <Route path="/register/chemist" element={<RegisterChemist />} />

        <Route path="/dashboard/patient" element={<PatientDashboard />} />

        <Route path="/dashboard/doctor" element={<DoctorDashboard />} />

        <Route path="/dashboard/lab" element={<LabDashboard />} />

        <Route path="/dashboard/pharmacy" element={<PharmacyDashboard />} />
    </Routes>
  );
}

export default App;
