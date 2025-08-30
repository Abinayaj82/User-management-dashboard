import React from 'react'
import { FaSearch } from "react-icons/fa";
import { IoIosContact } from "react-icons/io";
const Navbar = () => {
  return (
    <div className="w-full h-16 bg-[#154D71] text-white flex items-center justify-between px-4 fixed top-0">
      <h2>User Management Dashboard</h2>
      
      <div className="flex flex-row gap-5">
       <form className='flex flex-row gap-4 '>
         <FaSearch  className= 'mt-2 '/>
          <input type="text" placeholder="Search... " className='border-1 outline-1  border-white-400 rounded p-1'/>
               
         </form>
         <div className="flex flex-row gap-4">
         <IoIosContact  className=' mt-2 mr-0'/>
       <button className="cursor-pointer "> Login </button>
       </div>
       </div>
    </div>
  )
}

export default Navbar
