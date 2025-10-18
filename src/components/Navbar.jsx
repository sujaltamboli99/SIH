import React from 'react'
import logo from '../assets/Logo.png'

const Navbar = () => {
    return (
        <div className='h-12  shadow-lg bg-white flex flex-row justify-between items-center w-screen '>
            <img className="h-20 mt-5 w-30 ml-10" src={logo} alt="logo" />
            <h2 className="mr-15 font-semibold text-lg">Digital Health Records</h2>
        </div>
    );
}

export default Navbar;
