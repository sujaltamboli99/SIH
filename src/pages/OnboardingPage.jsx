import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from '../assets/Logo.png'

const roles = [
    {
        id: "patient",
        title: "patient",
        description: "Access your health records, appointments, and prescriptions",
        color: "bg-blue-500",
        icon: "👤",
    },
    {
        id: "Doctor",
        title: "Doctor",
        description: "Manage patient records and appointments",
        color: "bg-green-500",
        icon: "🧑‍⚕️",
    },
    {
        id: "lab",
        title: "Laboratory",
        description: "Manage lab tests and results for patients",
        color: "bg-purple-500",
        icon: "🧪",
    },
    {
        id: "Chemist Shop",
        title: "Chemist Shop",
        description: "Manage prescriptions and patient records",
        color: "bg-orange-500",
        icon: "💊",
    },
];

const OnboardingPage = () => {

    const [selectedRole, setSelctedRole] = useState("null");
    const navigate = useNavigate();

const handleContinue = () => {
  if (selectedRole) {
    switch (selectedRole) {
      case "patient":
        navigate("/register/patient");
        break;
      case "Doctor":
        navigate("/register/doctor");
        break;
      case "lab":
        navigate("/register/lab");
        break;
      case "Chemist Shop":
        navigate("/register/chemist");
        break;
      default:
        break;
    }
  }
};



    return (
        <div className="min-h-screen w-screen  bg-gradient-to-br from-blue-50 to-green-50 flex flex-col items-center">
            <header className="flex flex-row justify-between items-center  h-12 z-10 shadow-md w-screen bg-white">
                <img className="h-20 mt-5 w-30 ml-10" src={logo} alt="logo" />
                <h2 className="mr-15 font-semibold text-lg">Digital Health Records</h2>
            </header>

            <main className="flex flex-col justify-center items-center">
                <div className="flex flex-col justify-center items-center mt-10">
                    <h3 className="text-black font-bold text-4xl">स्वास्थ्य Sutra</h3>
                    <p className="text-black font-normal text-lg mt-5">Digital Health Record Management System</p>
                    <p className="text-gray-500 font-normal text-lg mt-1">For migrant workers in Kerala, aligned with SDGs</p>
                </div>

                <div className="mt-15">
                    <h2 className="text-blck font-semibold text-2xl text-center">Select Your Role</h2>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl w-full">
                        {roles.map((role) => (
                            <div
                                key={role.id}
                                onClick={() => setSelctedRole(role.id)}
                                className={`cursor-pointer w-50 mt-5 bg-white shadow-md rounded-xl p-6 flex flex-col items-center text-center 
              ${selectedRole === role.id ? "border-4 border-blue-600" : "hover:shadow-lg"}
            `}
                            >
                                <div
                                    className={`w-16 h-16 flex items-center justify-center rounded-full text-2xl text-white ${role.color}`}
                                >
                                    {role.icon}
                                </div>
                                <h3 className="mt-4 text-lg font-bold">{role.title}</h3>
                                <p className="text-gray-600 text-sm mt-2">{role.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

          <div className="text-center mt-10">
            <button
              onClick={handleContinue}
              disabled={!selectedRole}
              className={`px-8 py-3 rounded-lg text-white font-semibold transition-all duration-300 ${
                selectedRole
                  ? 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg hover:cursor-pointer'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              Continue
            </button>
          </div>
            </main>
        </div>
    );
}

export default OnboardingPage;
