import React from 'react'

function Navbar() {
  return (
    <nav className='flex bg-green-50 justify-between items-center p-4 shadow-md text-green-500'>
      <div className='logo font-semibold text-xl'>
        &lt;<span className='text-black'>Pass</span>
        <span className='text-2xl text-green-500'>OP</span>
        /&gt;</div>
      {/* <ul className='flex space-x-5 cursor-pointer'>
        <li className='hover:font-semibold'>Home</li>
        <li className='hover:font-semibold'>About</li>
        <li className='hover:font-semibold'>Contact</li>
      </ul> */}
      <button className='flex items-center justify-between bg-green-500 text-white px-2 py-1 rounded-full hover:bg-green-600 transition-all duration-200 transform hover:scale-105'>
        <img src="src/assets/github.png" alt="GitHub" className='w-7'/>
        <span className='font-bold ml-1 text-xs'>GitHub</span>
        </button>
    </nav>
  )
}

export default Navbar