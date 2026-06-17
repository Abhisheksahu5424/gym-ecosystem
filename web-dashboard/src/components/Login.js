import React, { useState } from 'react';

const Login = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Fake delay for the "Authenticating..." effect
        await new Promise(r => setTimeout(r, 800));

        const success = await onLogin(username, password);
        if (!success) {
            setError('Access Denied: Invalid Credentials');
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">

                {/* Logo Section */}
                <div style={{ marginBottom: '30px' }}>
                    <h1 className="login-title">Titan <span style={{ color: 'var(--neon-green)' }}>Squad</span></h1>
                    <div className="login-subtitle">HQ Access Terminal</div>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label">Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="ENTER ID"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    {error && (
                        <div style={{ color: '#ff4757', fontSize: '12px', marginTop: '15px', fontWeight: 'bold', background: 'rgba(255, 71, 87, 0.1)', padding: '10px', borderRadius: '8px' }}>
                            ⚠ {error}
                        </div>
                    )}

                    <button type="submit" className="btn-login" disabled={loading}>
                        {loading ? 'AUTHENTICATING...' : 'ENTER SYSTEM'}
                    </button>
                </form>

                <div style={{ marginTop: '30px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px' }}>
                    <p style={{ color: '#666', fontSize: '10px', letterSpacing: '1px' }}>SECURE CONNECTION ESTABLISHED</p>
                </div>
            </div>
        </div>
    );
};

export default Login;