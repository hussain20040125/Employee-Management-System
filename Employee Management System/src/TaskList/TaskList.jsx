import React from 'react'
import NewTask from './NewTask'

const TaskList = ({ data }) => {
  return (


    <div id='taskList' className='flex gap-5 overflow-x-auto w-full justify-start flex-nowrap h-[55%] mt-10 rounded-lg py-5'>

      {(data.tasks).map((e, i) =>
        <div key={i} className='flex-shrink-0 p-5 h-full bg-[#0c2342]  w-[300px] rounded-xl'>
          <div className="flex  justify-between items-center">
            <h3 className='bg-blue-700 px-3 py-1 text-sm rounded'>{e.category}</h3>
            <h4 className='text-sm'>{e.taskDate}</h4>
          </div>
          <h2 className='mt-5 text-2xl font-semibold'>{e.taskTitle}</h2>
          <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim molestiae itaque praesentium magnam quae numquam illo, unde similique nulla commodi ut omnis laborum ipsa sit odit recusandae architecto et maiores.</p>

        </div>

      )}

    </div>
  )
}

export default TaskList
