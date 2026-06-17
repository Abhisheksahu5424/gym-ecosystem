import React, { useState, useEffect } from 'react';
import api from './api';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import UserDashboard from './components/UserDashboard';
import Modal from './components/Modal';
import MemberForm from './components/MemberForm';
import TrainerForm from './components/TrainerForm';

export default function App() {
    const [token, setToken] = useState(localStorage.getItem('access_token'));
    const [userRole, setUserRole] = useState(localStorage.getItem('user_role'));
    const [username, setUsername] = useState(localStorage.getItem('username'));

    const [logs, setLogs] = useState([]);
    const [trainers, setTrainers] = useState([]);
    const [members, setMembers] = useState([]);
    const [diets, setDiets] = useState([]);

    const [trainerModalOpen, setTrainerModalOpen] = useState(false);
    const [memberModalOpen, setMemberModalOpen] = useState(false);
    const [selectedTrainer, setSelectedTrainer] = useState(null);
    const [selectedMember, setSelectedMember] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleLogin = async (user, pass) => {
        try {
            const response = await api.post('login/', { username: user, password: pass });
            const { access, role, username } = response.data;
            localStorage.setItem('access_token', access);
            localStorage.setItem('user_role', role);
            localStorage.setItem('username', username);
            setToken(access);
            setUserRole(role);
            setUsername(username);
            return true;
        } catch (e) { return false; }
    };

    const handleLogout = () => {
        localStorage.clear();
        setToken(null);
        setUserRole(null);
    };

    const fetchData = async () => {
        if (!token) return;
        setLoading(true);
        try {
            const d = await api.get('diets/');
            setDiets(d.data);
            if (userRole === 'OWNER' || userRole === 'SUPER_ADMIN') {
                const [l, t, m] = await Promise.all([api.get('ops/'), api.get('trainers/'), api.get('members/')]);
                setLogs(l.data); setTrainers(t.data); setMembers(m.data);
            } else if (userRole === 'TRAINER') {
                const m = await api.get('members/');
                setMembers(m.data);
            }
        } catch (e) { if (e.response?.status === 401) handleLogout(); }
        setLoading(false);
    };

    useEffect(() => { if (token) fetchData(); }, [token, userRole]);

    const handleSwipe = async (type) => {
        try { await api.post('ops/swipe/', { type }); fetchData(); } catch (e) { alert("Error"); }
    };

    const handleMemberSubmit = async (data) => {
        try {
            selectedMember ? await api.patch(`members/${selectedMember.id}/`, data) : await api.post('members/', data);
            setMemberModalOpen(false); fetchData();
        } catch (e) { alert("Error saving member"); }
    };

    const handleTrainerSubmit = async (data) => {
        try {
            selectedTrainer ? await api.patch(`trainers/${selectedTrainer.id}/`, data) : await api.post('trainers/', data);
            setTrainerModalOpen(false); fetchData();
        } catch (e) { alert("Error saving trainer"); }
    };

    if (!token) return <Login onLogin={handleLogin} />;

    // --- THIS IS THE UPDATED PART ---
    if (userRole === 'MEMBER') {
        return (
            <UserDashboard
                username={username}
                onLogout={handleLogout}
                handleSwipe={handleSwipe} // <--- Added this prop!
            />
        );
    }

    return (
        <div>
            <Dashboard
                role={userRole} logs={logs} trainers={trainers} members={members} diets={diets}
                handleSwipe={handleSwipe} onLogout={handleLogout}
                onOpenTrainerModal={(t) => { setSelectedTrainer(t); setTrainerModalOpen(true); }}
                onOpenMemberModal={(m) => { setSelectedMember(m); setMemberModalOpen(true); }}
                onDeleteTrainer={async (id) => { if (window.confirm("Delete?")) { await api.delete(`trainers/${id}/`); fetchData(); } }}
                onDeleteMember={async (id) => { if (window.confirm("Delete?")) { await api.delete(`members/${id}/`); fetchData(); } }}
            />
            <Modal isOpen={trainerModalOpen} onClose={() => setTrainerModalOpen(false)} title="TRAINER">
                <TrainerForm initialData={selectedTrainer} onSubmit={handleTrainerSubmit} />
            </Modal>
            <Modal isOpen={memberModalOpen} onClose={() => setMemberModalOpen(false)} title="MEMBER">
                <MemberForm initialData={selectedMember} trainers={trainers} diets={diets} onSubmit={handleMemberSubmit} />
            </Modal>
        </div>
    );
}