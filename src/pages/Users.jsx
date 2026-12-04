import React, { useState, useEffect } from 'react';
import API_URL from '../config';

function Users() {
const [users, setUsers] = useState([]);
const token = localStorage.getItem('token');

useEffect(() => {
    const fetchUsers = async () => {
    try {
        const res = await fetch(`${API_URL}/users`, {
        headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        if (res.ok) setUsers(data);
    } catch (err) {
        console.error(err);
    }
    };
    if (token) fetchUsers();
}, [token]);

return (
    <div style={{ backgroundColor: '#ffffff', padding: '25px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
    <h2 style={{ marginTop: 0, color: '#3f51b5', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>All Users</h2>
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {users.map((u) => (
        <li key={u._id} style={{ padding: '12px 0', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 'bold', color: '#1e293b' }}>{u.name}</span>
            <span style={{ color: '#64748b' }}>{u.email}</span>
        </li>
        ))}
    </ul>
    </div>
);
}

export default Users;
