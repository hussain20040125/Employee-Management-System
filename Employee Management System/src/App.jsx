import React, { useState, useEffect, useContext } from 'react'
import Login from './components/Auth/Login'
import Employee from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { setLocalStorage, getLocalStorage } from './utils/localStorage'
import { AuthContext } from './context/AuthProvider'


const App = () => {
  const [user, setUser] = useState("")
  const [loggedInData, setLoggedInData] = useState(null)


  let [userData] = useContext(AuthContext)

  useEffect(() => {
    let userData = localStorage.getItem('loggedIn')
    if (userData) {
      let loggedIn = JSON.parse(userData)
      setUser(loggedIn.role)
      setLoggedInData(loggedIn.data)
    }

  }, [])

  let a = [1, 2, 3, 4, 5]

  a.find((e) =>
    console.log('hello')
  )

  console.log(userData);
  function handleLogin(email, password) {


    if (email == 'admin@example.com') {
      const admin =  {
    "id": 1,
    "firstName": "Hussain",
    "email": "admin@example.com",
    "password": "123"
  }
      setLoggedInData(admin)
      localStorage.setItem('loggedIn', JSON.stringify({ 'role': 'admin', 'data': admin }))
      setUser('admin')
    } else if (userData) {

      const employee = userData.find((e) => email == e.email && password == e.password)
      if (employee) {

        setLoggedInData(employee)
        localStorage.setItem('loggedIn', JSON.stringify({ 'role': 'employee', 'data': employee }))
        setUser('employee')
      }
    } else {
      alert("Ops! Invalid Creadentiol")
    }
  }



  return <>
    {!user ? <Login handleLogin={handleLogin} /> : user === 'admin' ? <AdminDashboard changeUser={setUser} data={loggedInData} /> : user === 'employee' && <Employee changeUser={setUser} data={loggedInData} />}
    {/* <Employee /> */}
    {/* <AdminDashboard/> */}
  </>

}

export default App
