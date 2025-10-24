// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import PropTypes from 'prop-types';

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login(props) {
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [reenteredPassword, setReenteredPassword] = useState('')
  const [error, setError] = useState('')
  const navigator = useNavigate()

  const handleSubmit = async () => {
    if (!name || !password) {
      setError('All values are required')
      return;
    }

    if (password !== reenteredPassword) {
      setError('Passwords do not match')
      return;
    }

    const res = await fetch('http://localhost:3000/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, password }),
    });

    if (res.status == 200) {
      localStorage.setItem("user", 'LoggedInUser')
      navigator('/?loginSuccess=true')
    }
    else {
      setError("Invalid username or password.")
    }
  }

  return (
    <>
      <div>Login page</div>

      <p>Name</p>
      <input name='name' value={name} onChange={e => setName(e.target.value)} />
      <p>Password</p>
      <input name='password' type='password' value={password} onChange={e => setPassword(e.target.value)} />
      <p>Reenter your Password</p>
      <input name='reenteredPassword' type='password' value={reenteredPassword} onChange={e => setReenteredPassword(e.target.value)} />
      <br/>
      <br/>
      <button onClick={handleSubmit}>Login</button>

      <p>{error}</p>
    </>
  )
}

export default Login


// function Login(props) {
//   const [name, setName] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
  
//   const handleSubmit = () => {
//     // Add your submit logic here
//     console.log("Login button clicked")
//   }

//   return (
//     <>
//       <div>Login page</div>
  
//       <p>Enter your name</p>
//       <input />
//       <p>Enter your password</p>
//       <input />
//       <button onClick={handleSubmit}>Submit</button>

//       <p>{error}</p>
//     </>
//   );
// }

// export default Login;

// function Login({ onLogin }) {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     // Simple validation
//     if (!username || !password) {
//       setError('Please enter both username and password');
//       return;
//     }
    
//     if (username === 'admin' && password === 'password') {
//       setError('');
//       onLogin(true); // Call the login function passed from parent
//       navigate('/homepage'); // Navigate to homepage after successful login
//     } else {
//       setError('Invalid username or password');
//     }
//   };

//   return (
//     <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
//       <h2>Login</h2>
//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: '15px' }}>
//           <label htmlFor="username">Username:</label>
//           <input
//             type="text"
//             id="username"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             style={{ width: '100%', padding: '8px', marginTop: '5px' }}
//             placeholder="Enter username (try: admin)"
//           />
//         </div>
        
//         <div style={{ marginBottom: '15px' }}>
//           <label htmlFor="password">Password:</label>
//           <input
//             type="password"
//             id="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             style={{ width: '100%', padding: '8px', marginTop: '5px' }}
//             placeholder="Enter password (try: password)"
//           />
//         </div>
        
//         {error && (
//           <div style={{ color: 'red', marginBottom: '15px' }}>
//             {error}
//           </div>
//         )}
        
//         <button 
//           type="submit"
//           style={{ 
//             width: '100%', 
//             padding: '10px', 
//             backgroundColor: '#007bff', 
//             color: 'white', 
//             border: 'none', 
//             borderRadius: '4px',
//             cursor: 'pointer'
//           }}
//         >
//           Login
//         </button>
//       </form>
      
//       <div style={{ marginTop: '15px', fontSize: '14px', color: '#666' }}>
//         <p>Demo credentials:</p>
//         <p>Username: admin</p>
//         <p>Password: password</p>
//       </div>
//     </div>
//   );
// }

// Login.propTypes = {
//   onLogin: PropTypes.func.isRequired
// };


