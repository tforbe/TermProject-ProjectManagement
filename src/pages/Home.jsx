import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API_URL from '../config';
import Logo from '../assets/TermLogo.png';

function Home({ user }) {
const navigate = useNavigate();
const [projects, setProjects] = useState([]);

useEffect(() => {
    const fetchProjects = async () => {
    try {
        const res = await fetch(`${API_URL}/projects`);
        const data = await res.json();
        if (res.ok) setProjects(data);
    } catch (err) {
        console.error(err);
        }
    };
    fetchProjects();
}, []);

return (
    <div style={{ padding: '15px', color: '#1e293b' }}>
    <div style={{ textAlign: 'center', marginBottom: '35px', padding: '30px', backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 6px rgba(0,0,0,0.06)' }}>
        <img src={Logo} alt="projectManagement Logo" style={{ height: '70px', marginBottom: '12px', borderRadius: '8px' }} />
        <h1 style={{ margin: '0 0 10px 0', color: '#3f51b5', lineHeight: '1.2' }}>Project Management</h1>
        <p style={{ fontSize: '1.05rem', color: '#475569', maxWidth: '600px', margin: '0 auto 20px auto' }}>
            A collaborative full-stack platform for tracking team projects, milestones, and deliverables.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
        <button
            onClick={() => navigate('/projects')}
            style={{ padding: '10px 22px', backgroundColor: '#3f51b5', color: '#ffffff', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}
        >
            Manage Projects
        </button>
        {!user && (
            <button
            onClick={() => navigate('/signup')}
            style={{ padding: '10px 22px', backgroundColor: '#ff4081', color: '#ffffff', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}
            >
            Get Started
            </button>
        )}
        </div>
    </div>
<h2 style={{ borderBottom: '2px solid #cbd5e1', paddingBottom: '8px', marginBottom: '20px', color: '#1e293b' }}>
    Active Team Projects ({projects.length})
</h2>
    {projects.length === 0 ? (
        <p style={{ color: '#64748b' }}>No projects posted yet. Sign in to create the first project!</p>
    ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
            {projects.map((proj) => (
            <div key={proj._id} style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
            <h3 style={{ margin: '0 0 8px 0', color: '#3f51b5' }}>{proj.title}</h3>
            <p style={{ margin: '0 0 10px 0', fontSize: '0.9rem', color: '#64748b' }}>
                <strong>Lead:</strong> {proj.firstname} {proj.lastname} • <strong>Due:</strong> {proj.completion ? proj.completion.split('T')[0] : 'N/A'}
                </p>
                <p style={{ margin: 0, color: '#334155' }}>{proj.description}</p>
            </div>
            ))}
        </div>
        )}
    </div>
    );
}

export default Home;
