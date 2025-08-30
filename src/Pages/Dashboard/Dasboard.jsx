import React from 'react'
import {useEffect, useState} from 'react'
import axios from 'axios'
import UserCard from '../../Components/UserCard/UserCard';
import LeftSidebar from '../../Components/LeftSidebar/LeftSidebar';
import Modal from '../../Components/Modal/Modal';
import Loader from '../../Components/Loader/Loader';

const Dasboard = () => {
     const [users, setUsers] = useState([]);
     const [loading, setLoading] = useState(true);
     const [error, setError] = useState(null);
     const [deleteUserId, setDeleteUserId] = useState(null);
    useEffect(() => {
            const fetchUsers = async () => {
        try {
            const res = await axios.get("https://jsonplaceholder.typicode.com/users");
            const formattedUsers = res.data.map(user => ({
                id: user.id,
                name: user.name,
                email: user.email,
                role: 'User' ,
                status: 'Active',
            }));
            setUsers(formattedUsers);
            console.log(users.name)
        }catch (error){
            setError("Failed to fetch users");

        }finally {
            setLoading(false);
        }
    };
    fetchUsers();
    }, []);

     const toggleStatus = (id) => {
        setUsers(prevUsers =>
            prevUsers.map(user =>
                user.id === id ? {...user, status: user.status === 'Active' ? 'Inactive' : 'Active'}
                : user
            )
        );
        };
        const confirmDelete = (id) => {
            setDeleteUserId(id);
        };
        const deleteUser =() =>{
            setUsers(prevUsers => prevUsers.filter(user => user.id !== deleteUserId));
            setDeleteUserId(null);
        }

        if (error) return <div className="text-red-500">{error}</div>;
         if(loading) return <Loader />;

  return (
    <div className="flex flex-row ">
        <div className= "fixed top-16">
        <LeftSidebar />
        </div>
        <div className="ml-48 md:ml-35 sm:ml-10 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-16  w-900 bg-[#FFF9AF]">

        {users.map(user =>(
              <UserCard  key ={user.id} user={user} onToggleStatus ={toggleStatus} onDelete={confirmDelete} />  
        ))}
        {deleteUserId && (
            <Modal
            tittle="Confirm Deletion"
            message="Are you sure you want to delete this user?"
            confirm={deleteUser}
            cancel={() => setDeleteUserId(null)}
            />
        )}
        </div>
      
    </div>
  )

}
export default Dasboard
