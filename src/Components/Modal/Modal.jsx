import React from 'react'

const Modal = ({tittle,message ,cancel,confirm}) => {
  return (
    <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#33A1E0] p-8 rounded-lg shadow-lg z-50 w-96">
      
      <h3 className= "text-white text-xl ">{tittle}</h3>
      <p className="text-white">{message}</p>
      <div className= "flex gap-4 justify-end p-4">
      <button onClick={cancel}
       className="bg-white px-4 py-2 rounded hover:bg-white-400 cursor-pointer"
      > Cancel</button>
      <button onClick={confirm}
      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 cursor-pointer"> Delete</button>
      </div>
    </div>
  )
}

export default Modal
