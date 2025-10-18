import React from "react";
import { useNavigate } from "react-router-dom";
import Logo from '../assets/Logo.png';
import Doctor from '../assets/Doctor1.png';
import Footer1 from '../assets/RegisterYourself.png';
import Footer2 from '../assets/Verify-your-Health-ID.png';
import Footer3 from '../assets/AccessRecords.png';
import Footer4 from '../assets/SeamlessRecordSharing.png';

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 flex flex-col min-h-screen w-screen overflow-x-hidden">
      
      {/* Header */}
      <header className="flex flex-wrap justify-between items-center px-4 sm:px-6 py-3">
        <div className="flex items-center">
          <img className="h-20 w-auto sm:h-24" src={Logo} alt="Logo" />
        </div>

        <div className="flex flex-wrap gap-3 mt-3 sm:mt-0">
          <button className="px-4 py-2 border-2 border-blue-600 text-blue-800 font-semibold text-sm rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 hover:cursor-pointer">
            Login
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="px-4 py-2 bg-blue-800 text-white rounded-lg font-medium text-sm hover:cursor-pointer"
          >
            SignUp
          </button>
          <button className="px-4 py-2 border-2 border-purple-500 text-purple-500 rounded-lg font-medium text-sm bg-gradient-to-br from-blue-50 to-cyan-50 hover:cursor-pointer">
            Login As Admin
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex flex-col-reverse lg:flex-row gap-10 lg:gap-70 justify-center items-center px-1 sm:px-12 ">
        
        {/* Left Content */}
        <div className="flex flex-col gap-4 text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#00897B] leading-tight">
            Your Health Records <br className="hidden sm:block" /> anytime, anywhere
          </h2>
          <p className="text-[#122F5B] font-normal text-sm sm:text-base mt-3 sm:mt-5">
            Swasthya Sutra gives every citizen a unique Health ID and QR <br /> card linked to 
            their medical history, keeping records secure, <br /> portable, and always updated. 
            It connects patients with doctors, <br /> labs, pharmacies, and government health 
            schemes in a simple, <br /> inclusive way.
          </p>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center">
          <div className="absolute -top-6 sm:top-10 left-2  w-100 sm:w-110 h-40 sm:h-110 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full opacity-40"></div>
          <img
            className="relative z-10 w-60 sm:w-80 lg:w-[410px] h-auto mt-10"
            src={Doctor}
            alt="doctor"
          />
        </div>
      </main>

      {/* Footer Steps */}
      <footer className="flex flex-wrap justify-center gap-6 sm:gap-0 px-4 sm:px-10 py-6 bg-white/20 rounded-t-2xl">
        
        <div className="flex flex-col items-center text-center w-32 sm:w-40">
          <img className="w-12 h-12 sm:w-16 sm:h-16" src={Footer1} alt="footer1" />
          <p className="text-black font-medium text-sm sm:text-md mt-2">Register Yourself</p>
        </div>

        <div className="hidden sm:flex items-center">
          <div className="w-10 lg:w-20 h-0.5 bg-gray-300"></div>
        </div>

        <div className="flex flex-col items-center text-center w-32 sm:w-40">
          <img className="w-12 h-12 sm:w-16 sm:h-16" src={Footer2} alt="footer2" />
          <p className="text-black font-medium text-sm sm:text-md mt-2">Verify your Health ID</p>
        </div>

        <div className="hidden sm:flex items-center">
          <div className="w-10 lg:w-20 h-0.5 bg-gray-300"></div>
        </div>

        <div className="flex flex-col items-center text-center w-32 sm:w-40">
          <img className="w-12 h-12 sm:w-16 sm:h-16" src={Footer3} alt="footer3" />
          <p className="text-black font-medium text-sm sm:text-md mt-2">Access Records</p>
        </div>

        <div className="hidden sm:flex items-center">
          <div className="w-10 lg:w-20 h-0.5 bg-gray-300"></div>
        </div>

        <div className="flex flex-col items-center text-center w-32 sm:w-40">
          <img className="w-12 h-12 sm:w-16 sm:h-16" src={Footer4} alt="footer4" />
          <p className="text-black font-medium text-sm sm:text-md mt-2">Seamless Record Sharing</p>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;




