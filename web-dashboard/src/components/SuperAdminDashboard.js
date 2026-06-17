import React, { useState, useEffect } from 'react';
import axios from 'axios';

// App.js: <SuperAdminDashboard onLogout={handleLogout} />
export default function SuperAdminDashboard({ onLogout }) {
    const [owners, setOwners] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem('token');
        // Original was fetching users with OWNER role. 
        // Endpoint was likely /api/users/ (UserViewSet).
        if (token) {
            axios.get('http://127.0.0.1:8000/api/users/', {
                headers: { Authorization: `Bearer ${token}` }
            }).then(res => setOwners(res.data)).catch(console.error);
        }
    }, []);

    return (
        <div style={{ padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h1>Super Admin Panel</h1>
                <button onClick={onLogout}>Logout</button>
            </div>

            <h3>Gym Owners Management</h3>
            <ul>
                {owners.map(u => (
                    <li key={u.id}>{u.username} ({u.email})</li>
                ))}
            </ul>
        </div>
    );
}