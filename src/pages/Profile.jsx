import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API_URL from '../config';

function Profile({ user, setUser }) {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [message, setMessage] = useState('');

if (!user) {
    return <p>Please sign in to view your profile.</p>;
}

const handleUpdate = async (e) => {
    e.preventDefault();
    try {
        const res = await fetch(`${API_URL}/users/${user._id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name, email })
    });
    const data = await res.json();
    if (res.ok) {
        localStorage.setItem('user', JSON.stringify(data));
        setUser(data);
        setMessage('Profile updated successfully!');
        }
    } catch (err) {
        console.error(err);
    }
};

const handleDeleteAccount = async () => {
    if (!window.confirm('Are you sure you want to delete your account?')) return;
    try {
    const res = await fetch(`${API_URL}/users/${user._id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        navigate('/signup');
    }
    } catch (err) {
        console.error(err);
    }
};

return (
    <div style={{ maxWidth: '500px', margin: '0 auto', backgroundColor: '#ffffff', padding: '25px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
    <h2 style={{ marginTop: 0, color: '#3f51b5', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>My Profile</h2>
        {message && <p style={{ color: '#16a34a', fontWeight: 'bold' }}>{message}</p>}
    <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required style={{ width: '100%', padding: '8px', border: '1px solid #cbd5e1', borderRadius: '4px' }} />
        </div>
        <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: '100%', padding: '8px', border: '1px solid #cbd5e1', borderRadius: '4px' }} />
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
        <button type="submit" style={{ padding: '10px 18px', backgroundColor: '#3f51b5', color: '#ffffff', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
            Save Changes
        </button>
        <button type="button" onClick={handleDeleteAccount} style={{ padding: '10px 18px', backgroundColor: '#ef4444', color: '#ffffff', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
            Delete Account
        </button>
        </div>
    </form>
    </div>
);
}

export default Profile;
