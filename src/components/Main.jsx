import React from 'react'
import imageIcon from "../assets/imageicon.png"
import peopleIcon from "../assets/peopleicon.png"
import servicesIcon from "../assets/servicesicon.png"
import sideVid from "../assets/sidevid.mp4"
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'

const Main = () => {
  return (
    <div className="grid grid-cols-[3fr_2fr] mx-6">
    <div className=" ml-[60px]  w-full">
        <h2 className=' text-5xl font-Graphik font-bold w-[30lvw] tracking-wide mb-6'>Discover the World's Top Designers</h2>
        <p className='text-lg font-Graphik w-[35lvw]'>Explore work from the most talented and accomplished designers ready to take on your next project.
</p>
    <div className='mt-6 flex space-x-6'> 
        <button className='mainButtons bg-gray-700 text-white '><img src={imageIcon} alt="" className='h-6 mr-2' />Shots</button>
        <button className='mainButtons'><img src={peopleIcon} className='h-6 mr-2' alt="" />Designers</button>
        <button className='mainButtons'><img src={servicesIcon} className='h-6 mr-2' alt="" />Services</button>
    </div>
    <div className='relative mt-6  w-[40lvw] items-center' >
        <input type=" text" className='  hover:bg-transparent hover:border-2 hover:border-pink-100  w-full flex-1 h-[9lvh] border-0 rounded-4xl pl-[4lvh] bg-gray-100' placeholder='What type of design are you interested in?' />
        <button className='peer flex right-1.5 top-1 absolute w-[7.5lvh] h-[7.5lvh]  text-white flex items-center justify-center bg-pink-500 rounded-full font-bold hover:bg-pink-400 '><MagnifyingGlassIcon className=' rounded-full w-8 h-8'/></button>
    </div>
    <div className='mt-4 flex items-center space-x-2.5 font-medium'>
      <p>Popular:</p>
      <button className='buttonBlSearch'>Dashboard</button>
      <button className='buttonBlSearch'>Landing Page</button>
      <button className='buttonBlSearch'>E-commerce</button>
    </div>
    </div>

    <div className=" mr-[2lvw] overflow-hidden items-center justify-center flex  ">
        <video src={sideVid} autoPlay loop muted className='  flex-1 h-[60lvh] w-auto rounded-4xl p-2.5 m-2.5' ></video>
        </div>
</div>

  )
}

export default Main