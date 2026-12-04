import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API_URL from '../config';

function SignUp() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
};

const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
    const response = await fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
    });

    const data = await response.json();
    if (!response.ok) {
        setError(data.message || 'Sign up failed');
        return;
    }

    navigate('/signin');
    } catch (err) {
        setError('Unable to connect to server.');
    }
};

const inputStyle = {
    width: '100%',
    padding: '10px',
    border: '1px solid #cbd5e1',
    borderRadius: '4px',
    boxSizing: 'border-box'
};

return (
    <div style={{ maxWidth: '450px', margin: '40px auto', padding: '28px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', boxShadow: '0 2px 6px rgba(0,0,0,0.06)', color: '#1e293b' }}>
    <h2 style={{ borderBottom: '2px solid #3f51b5', paddingBottom: '10px', marginTop: 0, color: '#3f51b5' }}>Sign Up</h2>
    {error && <p style={{ color: '#ef4444', fontWeight: 'bold' }}>{error}</p>}
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required style={inputStyle} />
        </div>
        <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required style={inputStyle} />
        </div>
        <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} required style={inputStyle} />
        </div>
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#3f51b5', color: '#ffffff', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
            Sign Up
        </button>
    </form>
    <p style={{ marginTop: '15px', color: '#64748b' }}>
        Already have an account? <Link to="/signin" style={{ color: '#3f51b5', fontWeight: 'bold' }}>Sign In</Link>
    </p>
    </div>
);
}

export default SignUp;
