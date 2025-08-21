import React from 'react'

const NewTask = () => {
    return <>
        <div className='flex-shrink-0 p-5 h-full bg-[#0c2342]  w-[300px] rounded-xl'>
            <div className="flex  justify-between items-center">
                <h3 className='bg-blue-700 px-3 py-1 text-sm rounded'>High</h3>
                <h4 className='text-sm'>12 Aug 2025</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>Make a YouTube Video</h2>
            <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Tempora exercitationem quas Harum architecto excepturi laudantium? Dolore.</p>
            <div className='flex justify-between items-center'>
                <button className='bg-blue-700 py-1 px-2 mt-10 rounded-md'>mark as done</button>
                <button className='bg-blue-700 py-1 px-2 mt-10 rounded-md'>completed</button>
            </div>
        </div>
    </>


}

export default NewTask
