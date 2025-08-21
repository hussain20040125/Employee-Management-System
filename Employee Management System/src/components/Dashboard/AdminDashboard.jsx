import React from 'react'
import Header from '../other/Header'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'
const AdminDashboard = (props) => {
    //  localStorage.setItem('loggedIn', JSON.stringify({ 'role': '', 'data': '' }))
    return (
        <div className='p-7 h-screen w-full'>
            <Header changeUser={props.changeUser} data={props.data} />
            <CreateTask />
            <AllTask />

            
        </div>
    )
}

export default AdminDashboard
