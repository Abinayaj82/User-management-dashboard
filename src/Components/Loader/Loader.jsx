import React from 'react'

const Loader = () => {
  return (
    <div>
      <div className ="">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="bg-white shadow-md rounded-lg p-4  gap-4 animate-pulse">
          </div>
          ))}                
      </div>
    </div>
  )
}

export default Loader
