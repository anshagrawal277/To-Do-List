import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between bg-[#ae33f8] text-white py-2'>
      <div className="logo">
        <span className='font-bold text-xl mx-8'>iTask</span>
      </div>
      <ul className="flex gap-8 mx-8">
        <li className='hover:font-bold transition-all cursor-pointer'>Home</li>
        <li className='hover:font-bold transition-all cursor-pointer'>Your Todos</li>
      </ul>

    </nav>
  )
}

export default Navbar
