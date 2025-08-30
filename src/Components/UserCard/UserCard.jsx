import React from 'react'


const UserCard = ({user, onToggleStatus,onDelete}) => {
  return (
    <>
     <div>
   <div className="bg-white shadow-md rounded-lg p-4  gap-4 transition hover:shadow-lg">
       <div className="flex flex-col ">
        <h2 className="text-lg font-semibold">{user.name}</h2>
        <p className="text-gray-600">{user.email}</p>
        </div>
        <p  className="text-sm text-gray-500">{user.role}</p>
        <p
        className= {`text-sm font-medium ${
            user.status === 'Active' ? 'text-green-600' : 'text-red-600'
        }`}
        >
            {user.status}
        </p>
     <div className ="mt-4 flex flex-col sm:flex-row gap-2">
        <button 
        onClick ={() => onToggleStatus(user.id)}
        className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition cursor-pointer">Toggle status</button>
        <button 
        onClick ={() => onDelete(user.id)}
        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition cursor-pointer">Delete</button>
        <button className= "bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition cursor-pointer">Edit</button>
        </div>
    </div>
    </div> 
    </>
  
    
  )
}

export default UserCard
