import React, {useState,useEffect, createContext } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localStorage'

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
const [userData, setUserData] = useState('')

useEffect(() => {
  // setLocalStorage()
  let {admin,employees} =  getLocalStorage();
 setUserData(employees);
  
  },[])
    return (
        <div>
          <AuthContext.Provider value={[userData,setUserData]}>
            {children}
          </AuthContext.Provider>
        </div>
    )
}

export default AuthProvider
