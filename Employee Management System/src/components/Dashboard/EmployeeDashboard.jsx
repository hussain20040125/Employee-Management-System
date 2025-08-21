import React from 'react'
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumbers'
import TaskList from '../../TaskList/TaskList'

const EmployeeDashboard = (props) => {
 
  // localStorage.setItem('loggedIn', JSON.stringify({ 'role': '', 'data': '' }))
  return (
    <div className='p-10 bg-[#0f172a] h-screen'>
     <Header changeUser={props.changeUser} data={props.data} />
     <TaskListNumbers data={props.data} />
     <TaskList data={props.data} />
    </div>
  )
}

export default EmployeeDashboard
