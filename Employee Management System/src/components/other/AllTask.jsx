import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'



const AllTask = () => {
  const [userData, setUserData] = useContext(AuthContext)
 
console.log(userData);


  return (
    <div id='AllTask' className='bg-[1c1c1c] p-5 rounded mt-5 h-48 '>

      <div className='flex justify-between bg-blue-700 mb-2 py-2 px-4 rounded font-semibold'>
        <h2 className='w-1/5'>Employee Name</h2>
        <h2 className='w-1/5'>New Task</h2>
        <h2 className='w-1/5'>Active Task</h2>
        <h2 className='w-1/5'>Completed</h2>
        <h2 className='w-1/5'>Failed Task</h2>

      </div>

      {userData.map((e,i) => {

      return  <div key={i} className='flex justify-between bg-[#0c2342] mb-2 py-2 px-4 rounded'>
          <h2 className='w-1/5 ali'>{e.firstName}</h2>
          <h3 className='w-1/5 ali'>{e.taskCounts.newTask}</h3>
          <h3 className='w-1/5 ali'>{e.taskCounts.active}</h3>
          <h3 className='w-1/5 ali'>{e.taskCounts.completed}</h3>
          <h3 className='w-1/5 ali'>{e.taskCounts.failed}</h3>

        </div>
      })}

    </div>
  )
}

export default AllTask
