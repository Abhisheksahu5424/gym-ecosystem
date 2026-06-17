import React from 'react';
import '../index.css';

const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.85)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
        }}>
            <div style={{
                background: '#111', border: '1px solid #00ff9d', borderRadius: '12px', padding: '30px',
                width: '90%', maxWidth: '500px', position: 'relative', boxShadow: '0 0 30px rgba(0, 255, 157, 0.2)'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', alignItems: 'center' }}>
                    <h2 style={{ margin: 0, color: 'white', textTransform: 'uppercase', letterSpacing: '1px' }}>{title}</h2>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#ff4757', fontSize: '24px', cursor: 'pointer' }}>×</button>
                </div>
                {children}
            </div>
        </div>
    );
};
export default Modal;