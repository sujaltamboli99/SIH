import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const PatientDashboard = () => {
  return (
    <div className="flex flex-col h-screen">
      {/* Top Navbar */}
      <Navbar />

      {/* Bottom section with Sidebar + Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar on left */}
        <div className="w-64 h-full">
          <Sidebar />
        </div>

        {/* Main content area */}
        <div className="flex-1 bg-gray-50 p-6 overflow-auto">
          <h2></h2>
        </div>
      </div>
    </div>
  );
}

export default PatientDashboard;
