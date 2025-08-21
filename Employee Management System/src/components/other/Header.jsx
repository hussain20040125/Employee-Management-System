import React from 'react'

const Header = (props) => {



const logOut = () =>{
  let check = confirm('Are you sure to logout');
  if(check === true){
    localStorage.setItem('loggedIn','');
    props.changeUser('')
  }
}

  return (
    <div className='flex justify-between items-end'>
      <h1 className='text-2xl font-meduim'>Hello  <br /><span className='text-3xl font-semibold'>{props.data.firstName} 🤞</span></h1>
      <button onClick={logOut} className='bg-indigo-500 hover:bg-indigo-600 text-lg px-5 py-2 rounded-sm font-medium'>Log out</button>
    </div>
  )
}

export default Header
