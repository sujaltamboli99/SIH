import React from 'react'

const Sidebar = () => {
    return (
        <div className='w-64 h-screen flex flex-col z-20  bg-white shadow-lg justify-between  '>

            <div className='mt-12'>
                <h2 className='text-black font-bold text-xl text-center'>Swasthya Sutra</h2>
                <h4 className='text-gray-500 font-normal text-md text-center mt-3'>patient Portal</h4>
            </div>

            <div className='bg-gray-100 rounded-xl items-center w-50 p-3 flex justify-center flex-col ml-auto mr-auto mt-8'>
                <p className='text-black font-medium text-md text-center'>User</p>
                <p className='text-gray-500 font-normal text-md text-center'>user@example.com</p>
                <p className='text-gray-500 font-normal text-md text-center'>ID: N/A</p>
            </div>

            <nav className='flex flex-col gap-3 p-4 mb-10'>

                <div>
                    <h2 className='text-black font-normal text-lg p-4 hover:bg-gray-100 hover:rounded-xl'>🏠 Dashboard</h2>
                </div>

                <div>
                    <h2 className='text-black font-normal text-lg p-4 hover:bg-gray-100 hover:rounded-xl'>👤 My Profile</h2>
                </div>

                <div>
                    <h2 className='text-black font-normal text-lg p-4 hover:bg-gray-100 hover:rounded-xl'>🚨 Emergency</h2>
                </div>

                <div>
                    <h2 className='text-black font-normal text-lg p-4 hover:bg-gray-100 hover:rounded-xl'>❓ Help & Support</h2>
                </div>

            </nav>

            <div className='mb-40'>
                <button className="w-45 ml-auto mr-auto flex items-center justify-center gap-2 py-2 bg-gray-200 rounded-2xl hover:bg-gray-300">
                    <h2 className='text-lg font-medium text-black'>Logout</h2>
                </button>
            </div>

        </div>
    );
}

export default Sidebar;
