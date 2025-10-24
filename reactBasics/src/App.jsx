import { useEffect, useState } from 'react'
import './App.css'
import Homepage from './components/Homepage'
import Login from './components/Login'
import { Route, Routes, Link } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)
  const [isLoggedIn, setIsLoggedIn] = useState(true)
  const [exampleString, setExampleString] = useState("")
  const [users, setUsers] = useState([])

  async function fetchUsers() {
    const response = await fetch("http://localhost:3000/users");
    const data = await response.json();
  
    console.log(data)
    localStorage.setItem('id',"st125970")
    console.log(localStorage.getItem('id'))
    console.log(localStorage.removeItem(''))
    localStorage.clear
  }

  function showOutput() {
    console.log("Showing nth")
  }

  useEffect(() => {
    console.log("useEffect triggered with ", count)
    fetchUsers()
    // showOutput()
    console.log("The user id is", localStorage.getItem('id'))
    console.log("Should run after showOutput is completed.")
  }, [count])

  return (
    <>
      {/* <Greetings name="puskar" type ="student" />
      <button onClick={() => setCount(count + 1)} >Click me: {count} </button>

      <button onClick={()=> setIsLoggedIn(!isLoggedIn)}>Toggle Login</button>

      { isLoggedIn ?
        <Homepage /> :
        <Login />
      } */}

      <nav>
        <Link to="/">Home</Link>
        | <Link to="/login">Login</Link>
      </nav>
    
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/login' element={<Login />} />
        <Route path='*' element={<p>Page not found.</p>} />
      </Routes>
    </>
  )
}

export default App
