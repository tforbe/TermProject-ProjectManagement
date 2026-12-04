import React, { useState } from 'react';
import { BrowserRouter as Router, Route, NavLink, Routes } from 'react-router-dom';

import Home from './pages/Home';
import Projects from './pages/Projects';
import Users from './pages/Users';
import Profile from './pages/Profile';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import API_URL from './config';

import Logo from './assets/TermLogo.png';

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleSignOut = async () => {
    try {
      await fetch(`${API_URL}/auth/signout`);
    } catch (err) {
      console.error(err);
    }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const navLinkStyle = ({ isActive }) => ({
    color: isActive ? '#ff4081' : '#ffffff',
    fontWeight: isActive ? 'bold' : 'normal',
    textDecoration: 'none',
    padding: '6px 10px',
    borderBottom: isActive ? '2px solid #ff4081' : 'none',
  });

  return (
    <Router>
      <div style={{ fontFamily: 'Segoe UI, Arial, sans-serif', minHeight: '100vh', backgroundColor: '#f4f6f9' }}>
        <nav style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px 30px',
          backgroundColor: '#3f51b5',
          color: '#ffffff',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img src={Logo} alt="projectManagement Logo" style={{ height: '42px', width: 'auto', borderRadius: '4px' }} />
            <span style={{ fontSize: '1.3rem', fontWeight: 'bold', letterSpacing: '0.5px' }}>projectManagement</span>
          </div>

          <ul style={{ display: 'flex', alignItems: 'center', listStyle: 'none', gap: '18px', margin: 0, padding: 0 }}>
            <li><NavLink to="/" style={navLinkStyle}>HOME</NavLink></li>
            <li><NavLink to="/projects" style={navLinkStyle}>PROJECTS</NavLink></li>
            {!user ? (
              <>
                <li><NavLink to="/signup" style={navLinkStyle}>SIGN UP</NavLink></li>
                <li><NavLink to="/signin" style={navLinkStyle}>SIGN IN</NavLink></li>
              </>
            ) : (
              <>
                <li><NavLink to="/users" style={navLinkStyle}>USERS</NavLink></li>
                <li><NavLink to="/profile" style={navLinkStyle}>MY PROFILE</NavLink></li>
                <li>
                  <button
                    onClick={handleSignOut}
                    style={{
                      backgroundColor: '#ff4081',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '4px',
                      padding: '6px 14px',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    SIGN OUT
                  </button>
                </li>
              </>
            )}
          </ul>
        </nav>

        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '30px 20px' }}>
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route path="/projects" element={<Projects user={user} />} />
            <Route path="/users" element={<Users user={user} />} />
            <Route path="/profile" element={<Profile user={user} setUser={setUser} />} />
            <Route path="/signin" element={<SignIn setUser={setUser} />} />
            <Route path="/signup" element={<SignUp />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
