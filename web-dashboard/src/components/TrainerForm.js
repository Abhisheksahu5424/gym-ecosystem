import React, { useState } from 'react';

const TrainerForm = ({ initialData, onSubmit, loading }) => {
    const [formData, setFormData] = useState(initialData || {
        username: '',
        password: '',
        phone: '',
        specialization: 'General Fitness',
        years_experience: 1,
        shift_start: '06:00',
        shift_end: '14:00'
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

            {/* USERNAME & PASSWORD (Only for New Trainers) */}
            {!initialData && (
                <div style={styles.row}>
                    <div style={styles.group}>
                        <label style={styles.label}>Trainer ID</label>
                        <input name="username" placeholder="ex. TrainerJohn" onChange={handleChange} style={styles.input} onFocus={handleFocus} onBlur={handleBlur} required />
                    </div>
                    <div style={styles.group}>
                        <label style={styles.label}>Set Password</label>
                        <input name="password" type="password" placeholder="••••••••" onChange={handleChange} style={styles.input} onFocus={handleFocus} onBlur={handleBlur} required />
                    </div>
                </div>
            )}

            {/* SPECIALIZATION DROPDOWN (WITH ICONS) */}
            <div style={styles.group}>
                <label style={styles.label}>Expertise / Specialization</label>
                <select
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    style={{ ...styles.input, cursor: 'pointer', appearance: 'none' }}
                    onFocus={handleFocus} onBlur={handleBlur}
                >
                    <option style={{ background: '#111' }} value="General Fitness">🏋️ General Fitness</option>
                    <option style={{ background: '#111' }} value="Cardio & Endurance">🏃 Cardio & Endurance</option>
                    <option style={{ background: '#111' }} value="Strength & Conditioning">💪 Strength & Conditioning</option>
                    <option style={{ background: '#111' }} value="Bodybuilding">🏆 Bodybuilding</option>
                    <option style={{ background: '#111' }} value="HIIT">🔥 HIIT (High Intensity)</option>
                    <option style={{ background: '#111' }} value="Yoga & Pilates">🧘 Yoga & Pilates</option>
                    <option style={{ background: '#111' }} value="Rehabilitation">⚕️ Rehabilitation / Physio</option>
                    <option style={{ background: '#111' }} value="CrossFit">📦 CrossFit</option>
                    <option style={{ background: '#111' }} value="Boxing & MMA">🥊 Boxing & MMA</option>
                </select>
            </div>

            {/* PHONE & EXPERIENCE */}
            <div style={styles.row}>
                <div style={styles.group}>
                    <label style={styles.label}>Contact Phone</label>
                    <input name="phone" value={formData.phone} onChange={handleChange} style={styles.input} onFocus={handleFocus} onBlur={handleBlur} required />
                </div>
                <div style={styles.group}>
                    <label style={styles.label}>Experience (Yrs)</label>
                    <input type="number" name="years_experience" value={formData.years_experience} onChange={handleChange} style={styles.input} onFocus={handleFocus} onBlur={handleBlur} />
                </div>
            </div>

            {/* SHIFT TIMINGS */}
            <div style={styles.group}>
                <label style={styles.label}>Shift Schedule</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '10px', alignItems: 'center' }}>
                    <input type="time" name="shift_start" value={formData.shift_start} onChange={handleChange} style={{ ...styles.input, textAlign: 'center' }} onFocus={handleFocus} onBlur={handleBlur} />
                    <span style={{ color: '#666', fontSize: '12px', fontWeight: 'bold' }}>TO</span>
                    <input type="time" name="shift_end" value={formData.shift_end} onChange={handleChange} style={{ ...styles.input, textAlign: 'center' }} onFocus={handleFocus} onBlur={handleBlur} />
                </div>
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
                {loading ? 'PROCESSING...' : (initialData ? 'SAVE CHANGES' : 'ONBOARD TRAINER')}
            </button>
        </form>
    );
};

export default TrainerForm;