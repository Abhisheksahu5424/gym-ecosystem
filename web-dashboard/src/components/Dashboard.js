import React, { useState, useEffect } from 'react';

// --- LIVE TIMER ---
const LiveTimer = ({ startTime }) => {
    const [t, setT] = useState('0s');

    useEffect(() => {
        if (!startTime) return;
        const updateTimer = () => {
            const diff = new Date() - new Date(startTime);
            const hours = Math.floor(diff / 3600000);
            const minutes = Math.floor((diff % 3600000) / 60000);
            const seconds = Math.floor((diff % 60000) / 1000);

            let timeString = '';
            if (hours > 0) timeString += `${hours}h `;
            if (minutes > 0 || hours > 0) timeString += `${minutes}m `;
            timeString += `${seconds}s`;

            setT(timeString);
        };
        updateTimer();
        const interval = setInterval(updateTimer, 1000);
        return () => clearInterval(interval);
    }, [startTime]);

    return <span style={{ fontWeight: 'bold', marginLeft: '4px', color: 'white' }}>({t})</span>;
};

// --- HELPER: SPECIALIZATION BADGES ---
const getSpecBadge = (spec) => {
    const s = spec.toLowerCase();
    if (s.includes('yoga')) return { icon: '🧘', label: 'Yoga & Pilates', color: '#ff9ff3' };
    if (s.includes('cardio')) return { icon: '🏃', label: 'Cardio', color: '#00d2d3' };
    if (s.includes('strength')) return { icon: '💪', label: 'Strength', color: '#ff6b6b' };
    if (s.includes('body')) return { icon: '🏆', label: 'Bodybuilding', color: '#feca57' };
    if (s.includes('hiit')) return { icon: '🔥', label: 'HIIT', color: '#ff9f43' };
    if (s.includes('crossfit')) return { icon: '📦', label: 'CrossFit', color: '#54a0ff' };
    if (s.includes('box')) return { icon: '🥊', label: 'Boxing', color: '#ee5253' };
    return { icon: '🏋️', label: spec, color: 'var(--neon-green)' };
};

const Dashboard = ({ role, logs, trainers, members, diets, handleSwipe, onLogout, onOpenTrainerModal, onOpenMemberModal, onDeleteTrainer, onDeleteMember }) => {
    const isOwner = role && (role.toUpperCase().includes('OWNER') || role.toUpperCase().includes('ADMIN'));
    const activeMembers = members ? members.filter(m => m.is_in_gym) : [];

    return (
        <div className="container">

            <div className="header-container">
                <div>
                    <h1 className="main-header">TITAN <span style={{ color: 'var(--neon-green)' }}>COMMAND</span></h1>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '1px' }}>
                        LOGGED IN AS: <span style={{ color: 'white' }}>{role}</span>
                    </span>
                </div>
                <button className="btn-glowing" onClick={onLogout}>SYSTEM LOGOUT</button>
            </div>

            <div className="dashboard-grid">

                {/* 1. ACCESS CONTROL (LIVE) */}
                <div className="glass-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3 style={{ margin: 0 }}>Access Control</h3>
                        <span className="badge-live">● LIVE</span>
                    </div>

                    <div style={{ display: 'flex', gap: 15 }}>
                        <button className="btn btn-primary" onClick={() => handleSwipe('IN')} style={{ flex: 1, height: 50 }}>CHECK IN</button>
                        <button className="btn btn-danger" onClick={() => handleSwipe('OUT')} style={{ flex: 1, height: 50 }}>CHECK OUT</button>
                    </div>
                </div>

                {/* 2. FLOOR STATUS (LIVE) */}
                <div className="glass-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3 style={{ margin: 0 }}>Floor Status</h3>
                        <span className="badge-live">● LIVE</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
                        <div>
                            <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{activeMembers.length}</div>
                            <div style={{ fontSize: '10px', color: '#888' }}>ACTIVE</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{members ? members.length : 0}</div>
                            <div style={{ fontSize: '10px', color: '#888' }}>TOTAL</div>
                        </div>
                    </div>
                </div>

                {/* 3. MEMBER LIST (NOW MARKED LIVE) */}
                <div className="glass-card" style={{ gridColumn: '1 / -1' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <h3 style={{ margin: 0 }}>Titan Squad</h3>
                            <span className="badge-live">● LIVE</span>
                        </div>
                        <button className="btn btn-primary" onClick={() => onOpenMemberModal(null)}>+ ADD ATHLETE</button>
                    </div>
                    <table style={{ width: '100%' }}>
                        <thead>
                            <tr><th>Name</th><th>Goal</th><th>Status</th>{isOwner && <th>Fees</th>}<th>Actions</th></tr>
                        </thead>
                        <tbody>
                            {members && members.map(m => (
                                <tr key={m.id}>
                                    <td>
                                        <div style={{ fontWeight: 'bold' }}>{m.user_name}</div>
                                        <div style={{ fontSize: 10, color: '#888' }}>{m.phone}</div>
                                    </td>
                                    <td><span style={{ fontSize: '11px', color: '#ccc' }}>{m.goal}</span></td>
                                    <td>
                                        {m.is_in_gym ? (
                                            <span className="badge-live">● Active <LiveTimer startTime={m.active_checkin_time} /></span>
                                        ) : 'Resting'}
                                    </td>
                                    {isOwner && (
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <span>₹{m.monthly_fee}</span>
                                                <span style={{ fontSize: '10px', background: 'rgba(255, 255, 255, 0.1)', padding: '4px 8px', borderRadius: '6px', color: 'var(--neon-green)', border: '1px solid rgba(255, 255, 255, 0.1)' }}>{m.payment_mode}</span>
                                            </div>
                                        </td>
                                    )}
                                    <td>
                                        <button onClick={() => onOpenMemberModal(m)} style={{ color: '#4a90e2', background: 'none', border: 'none', cursor: 'pointer', marginRight: 10 }}>EDIT</button>
                                        {isOwner && <button onClick={() => onDeleteMember(m.id)} style={{ color: '#ff4757', background: 'none', border: 'none', cursor: 'pointer' }}>DEL</button>}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* 4. TRAINER STAFF (NOW MARKED LIVE) */}
                {isOwner && (
                    <div className="glass-card" style={{ gridColumn: '1 / -1' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <h3 style={{ margin: 0 }}>Trainer Staff</h3>
                                <span className="badge-live">● LIVE</span>
                            </div>
                            <button className="btn btn-primary" onClick={() => onOpenTrainerModal(null)}>+ NEW TRAINER</button>
                        </div>
                        <table style={{ width: '100%' }}>
                            <thead><tr><th>Name</th><th>Specialization</th><th>Shift</th><th>Actions</th></tr></thead>
                            <tbody>
                                {trainers && trainers.map(t => {
                                    const badge = getSpecBadge(t.specialization);
                                    return (
                                        <tr key={t.id}>
                                            <td style={{ fontWeight: 'bold' }}>{t.name}</td>
                                            <td>
                                                <span style={{
                                                    background: `rgba(255, 255, 255, 0.05)`,
                                                    color: badge.color,
                                                    padding: '6px 12px',
                                                    borderRadius: '6px',
                                                    fontSize: '11px',
                                                    border: `1px solid ${badge.color}44`,
                                                    fontWeight: '600',
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    gap: '6px'
                                                }}>
                                                    <span>{badge.icon}</span> {t.specialization}
                                                </span>
                                            </td>
                                            <td>
                                                <span style={{ fontSize: '11px', background: '#111', padding: '4px 8px', borderRadius: '4px', color: '#888' }}>
                                                    🕒 {t.shift_start} - {t.shift_end}
                                                </span>
                                            </td>
                                            <td>
                                                <button onClick={() => onOpenTrainerModal(t)} style={{ color: '#4a90e2', background: 'none', border: 'none', cursor: 'pointer', marginRight: 10 }}>EDIT</button>
                                                <button onClick={() => onDeleteTrainer(t.id)} style={{ color: '#ff4757', background: 'none', border: 'none', cursor: 'pointer' }}>DEL</button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* 5. DIET PLANS (DEV) */}
                {isOwner && (
                    <div className="glass-card" style={{ gridColumn: '1 / -1' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                            <h3 style={{ margin: 0 }}>Diet Plans</h3>
                            <span className="badge-dev">🛠 IN DEV</span>
                        </div>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            {diets && diets.length > 0 ? diets.map(d => (
                                <li key={d.id} style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <div style={{ color: 'white', fontSize: '13px', fontWeight: 'bold' }}>{d.name}</div>
                                        <div style={{ color: '#666', fontSize: '11px' }}>{d.description ? d.description.substring(0, 50) + '...' : ''}</div>
                                    </div>
                                    <div style={{ background: '#222', padding: '2px 8px', borderRadius: '4px', fontSize: '10px', color: 'var(--neon-green)' }}>
                                        {d.calories_per_day} cal
                                    </div>
                                </li>
                            )) : (
                                <li style={{ textAlign: 'center', padding: '20px', color: '#666', fontSize: '12px' }}>
                                    No diet plans available.
                                </li>
                            )}
                        </ul>
                    </div>
                )}

            </div>
        </div>
    );
};

export default Dashboard;