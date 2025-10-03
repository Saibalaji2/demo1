import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      navigate('/signin'); // If not authenticated, redirect to signin
    } else {
      // Fetch user data from the backend
      const fetchUserData = async () => {
        try {
          const response = await fetch('http://localhost:5000/api/user', {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          });
          const data = await response.json();
          setUserData(data);
        } catch (err) {
          console.error(err);
        }
      };
      fetchUserData();
    }
  }, [navigate]);

  if (!userData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="dashboard-container">
      <h2>Welcome, {userData.name}</h2>
      <p>Email: {userData.email}</p>
      <p>Dashboard Content</p>
      {/* You can show auction listings or any other information here */}
    </div>
  );
}

export default Dashboard;
