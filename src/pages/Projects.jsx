import React, { useState, useEffect } from 'react';
import API_URL from '../config';

function Projects({ user }) {
const canEdit = Boolean(user);
const token = localStorage.getItem('token');

const [projects, setProjects] = useState([]);
const [editingId, setEditingId] = useState(null);
const [formData, setFormData] = useState({
    title: '', firstname: '', lastname: '', email: '', completion: '', description: ''
});

const fetchProjects = async () => {
    try {
    const res = await fetch(`${API_URL}/projects`);
    const data = await res.json();
    if (res.ok) setProjects(data);
    } catch (err) {
    console.error(err);
    }
};

useEffect(() => {
    fetchProjects();
}, []);

const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
};

const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editingId ? `${API_URL}/projects/${editingId}` : `${API_URL}/projects`;
    const method = editingId ? 'PUT' : 'POST';

    const res = await fetch(url, {
    method,
    headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`},
    body: JSON.stringify(formData)
    });

    if (res.ok) {
    setFormData({ title: '', firstname: '', lastname: '', email: '', completion: '', description: '' });
    setEditingId(null);
    fetchProjects();
    }
};

const handleEdit = (proj) => {
    setEditingId(proj._id);
    setFormData({
    title: proj.title,
    firstname: proj.firstname,
    lastname: proj.lastname,
    email: proj.email,
    completion: proj.completion ? proj.completion.split('T')[0] : '',
    description: proj.description
    });
};

const handleDelete = async (id) => {
    const res = await fetch(`${API_URL}/projects/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) fetchProjects();
};

const inputStyle = {
    padding: '10px',
    border: '1px solid #cbd5e1',
    borderRadius: '4px',
    fontSize: '14px'
};

return (
    <div style={{ padding: '15px', color: '#1e293b' }}>
    <h2 style={{ borderBottom: '2px solid #3f51b5', paddingBottom: '10px', color: '#3f51b5' }}>
        Project Workspace
    </h2>
    <p style={{ color: '#475569', marginBottom: '25px' }}>
        {canEdit ? 'Create, update, or remove team projects below.' : 'Sign in to add or edit projects.'}
    </p>

    {canEdit && (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '30px', padding: '22px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.04)' }}>
        <h3 style={{ margin: 0, color: '#1e293b' }}>{editingId ? 'Edit Project' : 'Create New Project'}</h3>
        <input type="text" name="title" placeholder="Project Title" value={formData.title} onChange={handleChange} required style={inputStyle} />
        <textarea name="description" placeholder="Project Description" value={formData.description} onChange={handleChange} required rows="3" style={inputStyle} />
        <input type="date" name="completion" value={formData.completion} onChange={handleChange} required style={inputStyle} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
            <input type="text" name="firstname" placeholder="Lead First Name" value={formData.firstname} onChange={handleChange} required style={inputStyle} />
            <input type="text" name="lastname" placeholder="Lead Last Name" value={formData.lastname} onChange={handleChange} required style={inputStyle} />
            <input type="email" name="email" placeholder="Lead Email" value={formData.email} onChange={handleChange} required style={inputStyle} />
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" style={{ padding: '10px 18px', backgroundColor: '#3f51b5', color: '#ffffff', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
            {editingId ? 'Update Project' : 'Add Project'}
            </button>
            {editingId && (
            <button
                type="button"
                onClick={() => { setEditingId(null); setFormData({ title: '', firstname: '', lastname: '', email: '', completion: '', description: '' }); }}
                style={{ padding: '10px 18px', backgroundColor: '#64748b', color: '#ffffff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Cancel
            </button>
            )}
        </div>
        </form>
    )}

    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {projects.map((project) => (
        <div key={project._id} style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '20px', backgroundColor: '#ffffff', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
            <h3 style={{ margin: '0 0 8px 0', color: '#3f51b5' }}>{project.title}</h3>
            <p style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#64748b' }}>
            <strong>Lead:</strong> {project.firstname} {project.lastname} ({project.email}) • <strong>Target Date:</strong> {project.completion ? project.completion.split('T')[0] : ''}
            </p>
            <p style={{ margin: '0 0 12px 0', color: '#334155' }}>{project.description}</p>
            {canEdit && (
            <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={() => handleEdit(project)} style={{ padding: '6px 14px', backgroundColor: '#3f51b5', color: '#ffffff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Edit</button>
                <button onClick={() => handleDelete(project._id)} style={{ padding: '6px 14px', backgroundColor: '#ef4444', color: '#ffffff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
            </div>
            )}
        </div>
        ))}
    </div>
    </div>
);
}

export default Projects;
