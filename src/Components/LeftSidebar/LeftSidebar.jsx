import React from 'react' 

const LeftSidebar = () => {
  return (
    <div className="w-48 h-screen md:w-35 sm:w-0 bg-[#1C6EA4] p-4 cursor-pointer">
      <a className=" block px-4 py-2 hover:bg-[#154D71]  text-white">Dashboard</a>
      <a  className="block px-4 py-2 hover:bg-[#154D71]  text-white">About</a>
      <a  className="block px-4 py-2 hover:bg-[#154D71]  text-white">Contact</a>
    </div>
  )
}

export default LeftSidebar
