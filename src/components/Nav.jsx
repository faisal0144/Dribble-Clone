import React from 'react'
import logo from "../assets/Dribbble-Logo.jpg"
const Nav = () => {
  return (
    <div className=' h-[12lvh] mt-3.5 mb-2.5 mx-6 flex items-center '>
        <img className=" h-[8lvh] mr-[4lvw]"src={logo} alt="" />
        <div className='flex justify-between w-full'>
    <div className='left h-[10lvh] flex items-center space-x-8 mb-0.5' >
       
       <a href="#" className='nav-links'>Explore</a>
       <a href="#" className='nav-links'>Find Talent</a>
       <a href="#" className='nav-links'>Get Hired</a>
       <a href="#" className='nav-links'>Blog</a>
        </div>

        <div className='right flex space-x-6 items-center'>
            <button className='font-[inter] font-medium'>SignUp</button>
            <button className=' font-[inter] font-medium px-6  h-[45px]  bg-gray-900 text-white rounded-4xl hover:bg-gray-600'>Login</button>
        </div>
        </div>
       
    </div>
  )
}

export default Nav