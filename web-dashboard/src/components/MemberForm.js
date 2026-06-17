import React, { useState } from 'react';

const MemberForm = ({ initialData, onSubmit, loading }) => {
    const [formData, setFormData] = useState(initialData || {
        username: '',
        password: '',
        phone: '',
        membership_expiry: '',
        monthly_fee: 2000,
        payment_mode: 'Cash',
        goal: 'General Fitness'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    // --- PREMIUM NEON STYLES ---
    const styles = {
        container: {
            display: 'flex',
            flexDirection: 'column',
            gap: '20px'
        },
        group: {
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
        },
        label: {
            color: 'var(--neon-green)',
            fontSize: '10px',
            fontWeight: '800',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            marginLeft: '4px'
        },
        input: {
            width: '100%',
            padding: '14px 16px',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            color: 'white',
            fontSize: '14px',
            outline: 'none',
            fontFamily: 'inherit',
            transition: 'all 0.3s ease',
            boxSizing: 'border-box'
        },
        row: {
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px'
        }
    };

    // Focus Effects
    const handleFocus = (e) => {
        e.target.style.borderColor = 'var(--neon-green)';
        e.target.style.boxShadow = '0 0 15px rgba(0, 255, 157, 0.15)';
        e.target.style.background = 'rgba(0, 0, 0, 0.4)';
    };

    const handleBlur = (e) => {
        e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        e.target.style.boxShadow = 'none';
        e.target.style.background = 'rgba(255, 255, 255, 0.05)';
    };

    return (
        <form onSubmit={handleSubmit} style={styles.container}>

            {/* USERNAME & PASSWORD (Only for New Members) */}
            {!initialData && (
                <div style={styles.row}>
                    <div style={styles.group}>
                        <label style={styles.label}>Athlete Name / ID</label>
                        <input name="username" placeholder="ex. User1" onChange={handleChange} style={styles.input} onFocus={handleFocus} onBlur={handleBlur} required />
                    </div>
                    <div style={styles.group}>
                        <label style={styles.label}>Set Password</label>
                        <input name="password" type="password" placeholder="••••••••" onChange={handleChange} style={styles.input} onFocus={handleFocus} onBlur={handleBlur} required />
                    </div>
                </div>
            )}

            {/* PHONE & EXPIRY */}
            <div style={styles.row}>
                <div style={styles.group}>
                    <label style={styles.label}>Phone Number</label>
                    <input name="phone" value={formData.phone} onChange={handleChange} style={styles.input} onFocus={handleFocus} onBlur={handleBlur} required />
                </div>
                <div style={styles.group}>
                    <label style={styles.label}>Membership Expiry</label>
                    <input type="date" name="membership_expiry" value={formData.membership_expiry} onChange={handleChange} style={styles.input} onFocus={handleFocus} onBlur={handleBlur} required />
                </div>
            </div>

            {/* PAYMENT & FEES */}
            <div style={styles.row}>
                <div style={styles.group}>
                    <label style={styles.label}>Monthly Fee (₹)</label>
                    <input type="number" name="monthly_fee" value={formData.monthly_fee} onChange={handleChange} style={styles.input} onFocus={handleFocus} onBlur={handleBlur} />
                </div>
                <div style={styles.group}>
                    <label style={styles.label}>Payment Method</label>
                    <select
                        name="payment_mode"
                        value={formData.payment_mode}
                        onChange={handleChange}
                        style={{ ...styles.input, cursor: 'pointer', appearance: 'none' }}
                        onFocus={handleFocus} onBlur={handleBlur}
                    >
                        <option style={{ background: '#111' }} value="Cash">💵 Cash</option>
                        <option style={{ background: '#111' }} value="UPI">📱 UPI (GPay/PhonePe)</option>
                        <option style={{ background: '#111' }} value="Card">💳 Credit/Debit Card</option>
                        <option style={{ background: '#111' }} value="Net Banking">🏦 Net Banking</option>
                        <option style={{ background: '#111' }} value="Wallet">👛 Wallet / Other</option>
                    </select>
                </div>
            </div>

            {/* FITNESS GOAL */}
            <div style={styles.group}>
                <label style={styles.label}>Primary Fitness Goal</label>
                <select
                    name="goal"
                    value={formData.goal}
                    onChange={handleChange}
                    style={{ ...styles.input, cursor: 'pointer', appearance: 'none' }}
                    onFocus={handleFocus} onBlur={handleBlur}
                >
                    <option style={{ background: '#111' }} value="General Fitness">🏋️ General Fitness</option>
                    <option style={{ background: '#111' }} value="Muscle Gain">💪 Muscle Gain (Hypertrophy)</option>
                    <option style={{ background: '#111' }} value="Weight Loss">🏃 Weight Loss / Shredding</option>
                    <option style={{ background: '#111' }} value="Endurance">⚡ Endurance & Cardio</option>
                    <option style={{ background: '#111' }} value="Powerlifting">🏋️‍♂️ Powerlifting</option>
                </select>
            </div>

            {/* ACTION BUTTON */}
            <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
                style={{
                    width: '100%',
                    padding: '16px',
                    marginTop: '10px',
                    fontSize: '13px',
                    letterSpacing: '1px'
                }}
            >
                {loading ? 'PROCESSING...' : (initialData ? 'SAVE CHANGES' : 'ADD TO SQUAD')}
            </button>
        </form>
    );
};

export default MemberForm;