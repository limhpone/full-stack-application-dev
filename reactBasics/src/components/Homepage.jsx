import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import PropTypes from 'prop-types';
import Greetings from './Greetings';

function Homepage({ onLogout, username = "User" }) {
  const [count, setCount] = useState(0);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Handle logout with navigation
  const handleLogout = () => {
    onLogout(); // Call the logout function from parent
    navigate('/login'); // Navigate back to login page
  };

  // Fetch users from API
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await response.json();
      setUsers(data.slice(0, 5)); // Show only first 5 users
      console.log("Fetched users:", data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log("Homepage mounted, count:", count);
    if (count === 0) {
      fetchUsers(); // Fetch users when component first mounts
    }
  }, [count]);

  useEffect(() => {
    // Check if user just logged in successfully
    const loginSuccess = searchParams.get('loginSuccess');
    if (loginSuccess === 'true') {
      setShowSuccessMessage(true);
      // Remove the parameter from URL after showing message
      setSearchParams({});
      
      // Hide message after 5 seconds
      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 5000);
    }
  }, [searchParams, setSearchParams]);

  return (
    <div style={{ padding: '20px' }}>
      {/* Login Success Message */}
      {showSuccessMessage && (
        <div style={{ 
          backgroundColor: '#d4edda', 
          color: '#155724', 
          padding: '12px', 
          marginBottom: '20px', 
          border: '1px solid #c3e6cb', 
          borderRadius: '4px',
          textAlign: 'center',
          fontWeight: 'bold'
        }}>
          🎉 Login is successful! Welcome to the Homepage!
        </div>
      )}
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Welcome to the Homepage!</h1>
        <button 
          onClick={handleLogout}
          style={{ 
            padding: '8px 16px', 
            backgroundColor: '#dc3545', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      </div>

      {/* Greeting Components */}
      <div style={{ marginBottom: '30px' }}>
        <Greetings name={username} type="student" />
        <Greetings name="Welcome" type="person" />
      </div>

      {/* Counter Section */}
      <div style={{ marginBottom: '30px' }}>
        <h3>Counter Demo</h3>
        <button 
          onClick={() => setCount(count + 1)}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#007bff', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer',
            marginRight: '10px'
          }}
        >
          Click Me: {count}
        </button>
        <button 
          onClick={() => setCount(0)}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#6c757d', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Reset
        </button>
      </div>

      {/* Users Section */}
      <div>
        <h3>Sample Users</h3>
        {loading ? (
          <p>Loading users...</p>
        ) : (
          <div style={{ display: 'grid', gap: '10px' }}>
            {users.length > 0 ? (
              users.map(user => (
                <div 
                  key={user.id} 
                  style={{ 
                    padding: '10px', 
                    border: '1px solid #ddd', 
                    borderRadius: '4px',
                    backgroundColor: '#f8f9fa'
                  }}
                >
                  <strong>{user.name}</strong> - {user.email}
                  <br />
                  <small>{user.company.name}</small>
                </div>
              ))
            ) : (
              <p>No users loaded yet. Click the counter to refresh!</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

Homepage.propTypes = {
  onLogout: PropTypes.func.isRequired,
  username: PropTypes.string
};

export default Homepage;
