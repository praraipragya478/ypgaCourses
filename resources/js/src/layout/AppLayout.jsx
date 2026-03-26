import React from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function AppLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    async function onLogout() {
        await logout();
        navigate('/login');
    }

    return (
        <div className="app-shell">
            <aside className="sidebar">
                <div className="brand">
                    <Link to="/dashboard">Yoga Courses</Link>
                </div>

                <nav className="nav">
                    <NavLink to="/dashboard">Dashboard</NavLink>

                    <div className="nav-group">
                        <div className="nav-group-title">Orders & Subscriptions</div>
                        <NavLink to="/orders">Orders</NavLink>
                        <NavLink to="/payments">Payment & Invoice</NavLink>
                        <NavLink to="/subscriptions">My Subscriptions</NavLink>
                        <NavLink to="/invoices">Invoices</NavLink>
                    </div>

                    <div className="nav-group">
                        <div className="nav-group-title">E-Learning</div>
                        <NavLink to="/learning">Learning Page</NavLink>
                        <NavLink to="/assignments">Assignments</NavLink>
                        <NavLink to="/video-history">Video History</NavLink>
                        <NavLink to="/notes">My Notes</NavLink>
                    </div>

                    <div className="nav-group">
                        <div className="nav-group-title">Quizzes</div>
                        <NavLink to="/quizzes">Quiz</NavLink>
                        <NavLink to="/my-results">My Results</NavLink>
                    </div>
                </nav>
            </aside>

            <main className="main">
                <header className="topbar">
                    <div className="topbar-left">
                        <div className="muted">Logged in as</div>
                        <div className="strong">{user?.name || user?.email}</div>
                    </div>
                    <div className="topbar-right">
                        <button className="btn" onClick={onLogout}>
                            Logout
                        </button>
                    </div>
                </header>

                <div className="content">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}

