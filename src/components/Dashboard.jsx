import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

function Dashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            const result = await authService.getProfile();
            if (result.success) {
                setUser(result.data);
            } else {
                navigate('/login');
            }
            setLoading(false);
        };

        fetchProfile();
    }, [navigate]);

    const handleLogout = async () => {
        await authService.logout();
        navigate('/login');
    };

    if (loading) {
        return (
            <div className="dashboard-container">
                <div className="loading">Loading...</div>
            </div>
        );
    }

    return (
        <div className="dashboard-container">
            <div className="dashboard-card">
                <div className="dashboard-header">
                    <h1>Hello, welcome.</h1>
                    <button onClick={handleLogout} className="btn-logout">
                        Logout
                    </button>
                </div>
                
                {user && (
                    <div className="user-info">
                        <div className="info-item">
                            <span className="label">Username:</span>
                            <span className="value">{user.username}</span>
                        </div>
                        <div className="info-item">
                            <span className="label">Email:</span>
                            <span className="value">{user.email}</span>
                        </div>
                        <div className="info-item">
                            <span className="label">Phone:</span>
                            <span className="value">{user.phone}</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Dashboard;
