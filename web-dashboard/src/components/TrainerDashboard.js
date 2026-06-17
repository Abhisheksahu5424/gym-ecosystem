import React from 'react';

// App.js: <TrainerDashboard members={members} onLogout={handleLogout} />
export default function TrainerDashboard({ members, onLogout }) {
    return (
        <div style={{ padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h1>Trainer Portal</h1>
                <button onClick={onLogout}>Logout</button>
            </div>

            <h3>Assigned Members</h3>
            <ul>
                {members.map(m => (
                    <li key={m.id}>
                        {m.user_name} - Goal: {m.goal}
                    </li>
                ))}
            </ul>
        </div>
    );
}