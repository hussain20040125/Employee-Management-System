import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'


const CreateTask = () => {

    const [userData, setUserData] = useContext(AuthContext)


    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [assignTo, setAssignTo] = useState('')
    const [category, setCategory] = useState('')

    const [newtask, setNewTask] = useState({})

    const submitHandler = (e) => {
        e.preventDefault()
        setNewTask({ taskTitle, taskDescription, taskDate, category, active: false, newTask: true, completed: false, failed: false });

        const data = userData   
        console.log(data);

        data.forEach(e => {
            if (assignTo === e.firstName) {
                e.tasks.push(newtask)
                console.log(e);

            }
        });
        setUserData(data)


        setTaskTitle('')
        setAssignTo('')
        setCategory('')
        setTaskDate('')
        setTaskDescription('')

    }

    return (
        <div className='p-5 bg-[#060e1f] mt-7 rounded '>
            <form onSubmit={(e) => submitHandler(e)} className='flex w-full  flex-wrap items-start justify between'>
                <div className='w-1/2'>
                    <div>
                        <h3 className='text-sm  text-gray-300 mb-0.5'>Task title</h3>
                        <input
                            value={taskTitle}
                            onChange={(e) => setTaskTitle(e.target.value)}
                            className='text-sm py-2 px-2 w-4/5 rounded-md outline-none bg-transparent border-[1px] border-gray-400 mb-4 ' type="text" placeholder='Make a UI design' />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-1'>Date</h3>
                        <input
                            value={taskDate}
                            onChange={(e) => setTaskDate(e.target.value)}
                            className='text-sm py-2 px-2 w-4/5 rounded-md outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="date" />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Assign to</h3>
                        <input
                            value={assignTo}
                            onChange={(e) => setAssignTo(e.target.value)}
                            className='text-sm py-2 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text" placeholder='employee name' />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
                        <input
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className='text-sm py-2 px-2 w-4/5 rounded-md outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text" placeholder='design, dev etc' />
                    </div>
                </div>

                <div className='w-2/5 flex flex-col items-start'>
                    <h3 className='text-sm text-gray-300 mb-2'>Description</h3>
                    <textarea
                        value={taskDescription}
                        onChange={(e) => setTaskDescription(e.target.value)}
                        className='w-full h-44 text-sm py-2 px-4 rounded-md outline-none bg-transparent border-[1px] border-gray-400' name="" id=""></textarea>
                    <button className='bg-indigo-500 py-3 hover:bg-indigo-600 px-4 rounded text-sm mt-4 w-full'>Create Task</button>
                </div>

            </form>
        </div>
    )
}

export default CreateTask
