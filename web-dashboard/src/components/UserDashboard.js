import React, { useState, useEffect } from 'react';
import api from '../api';

// --- LIVE TIMER (UPDATED WITH SECONDS) ---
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
        const interval = setInterval(updateTimer, 1000); // 1-Second Interval
        return () => clearInterval(interval);
    }, [startTime]);

    return <span style={{ marginLeft: 5, color: '#fff', fontWeight: 'bold' }}>({t})</span>;
};

const UserDashboard = ({ username, onLogout, handleSwipe }) => {
    const [history, setHistory] = useState([]);
    const [stats, setStats] = useState({ workouts: 0, streak: 0 });
    const [loading, setLoading] = useState(true);

    const fetchMemberData = async () => {
        try {
            const response = await api.get('ops/');
            setHistory(response.data);
            setStats({ workouts: response.data.length, streak: response.data.length > 0 ? 1 : 0 });
        } catch (error) { console.error("Error", error); }
        setLoading(false);
    };

    useEffect(() => { fetchMemberData(); }, []);

    const onSwipe = async (type) => {
        await handleSwipe(type);
        setTimeout(fetchMemberData, 500);
    };

    const formatDate = (isoString) => {
        return new Date(isoString).toLocaleString('en-US', {
            weekday: 'short', month: 'short', day: 'numeric',
            hour: '2-digit', minute: '2-digit'
        });
    };

    return (
        <div className="container">
            {/* HEADER */}
            <div className="header-container">
                <div>
                    <h1 className="main-header">TITAN <span style={{ color: 'var(--neon-green)' }}>ATHLETE</span></h1>
                    <div style={{ color: 'var(--text-muted)', fontSize: '11px', letterSpacing: '1px', marginTop: '4px' }}>
                        WELCOME BACK, <span style={{ color: 'white' }}>{username}</span>
                    </div>
                </div>
                <button className="btn btn-glowing" onClick={onLogout}>LOGOUT</button>
            </div>

            {/* QUICK ACTIONS */}
            <div className="glass-card" style={{ marginBottom: '30px', textAlign: 'center', padding: '40px 20px' }}>
                <h3 style={{ justifyContent: 'center', marginBottom: '30px' }}>SESSION CONTROL</h3>
                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button onClick={() => onSwipe('IN')} className="btn btn-primary" style={{ minWidth: '180px' }}>
                        START WORKOUT
                    </button>
                    <button onClick={() => onSwipe('OUT')} className="btn btn-danger" style={{ minWidth: '180px' }}>
                        END WORKOUT
                    </button>
                </div>
            </div>

            {/* STATS GRID */}
            <div className="dashboard-grid" style={{ marginBottom: '30px' }}>
                <div className="glass-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '42px', fontWeight: '800', color: 'var(--neon-green)' }}>{stats.workouts}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase' }}>Total Sessions</div>
                </div>
                <div className="glass-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '42px', fontWeight: '800', color: 'white' }}>ACTIVE</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase' }}>Membership Status</div>
                </div>
            </div>

            {/* HISTORY LIST */}
            <div className="glass-card">
                <h3>RECENT ACTIVITY</h3>
                <div style={{ maxHeight: '350px', overflowY: 'auto' }}>
                    {loading ? <p style={{ textAlign: 'center', color: '#666' }}>Loading...</p> : (
                        <table style={{ margin: 0 }}>
                            <tbody>
                                {history.length === 0 ? (
                                    <tr><td colSpan="2" style={{ textAlign: 'center', color: '#666', padding: '30px' }}>No workouts yet. Start today!</td></tr>
                                ) : history.map((log) => (
                                    <tr key={log.id}>
                                        <td>
                                            <div style={{ fontWeight: '600', color: 'white', marginBottom: '4px' }}>GYM SESSION</div>
                                            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{formatDate(log.checkin_time)}</div>
                                        </td>
                                        <td style={{ textAlign: 'right' }}>
                                            {log.checkout_time ?
                                                <span style={{ color: '#666', fontSize: '10px', background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: '4px' }}>COMPLETED</span> :
                                                <span className="badge-live">
                                                    ● ACTIVE <LiveTimer startTime={log.checkin_time} />
                                                </span>
                                            }
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;