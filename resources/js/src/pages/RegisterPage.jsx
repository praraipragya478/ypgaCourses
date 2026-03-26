import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function RegisterPage() {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function onSubmit(e) {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await register(form);
            navigate('/dashboard');
        } catch (err) {
            const msg =
                err?.response?.data?.message ||
                (err?.response?.data?.errors
                    ? Object.values(err.response.data.errors).flat().join(' ')
                    : 'Registration failed');
            setError(msg);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <h1>Create account</h1>
                {error ? <div className="alert">{error}</div> : null}
                <form onSubmit={onSubmit} className="form">
                    <label>
                        Name
                        <input
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            required
                        />
                    </label>
                    <label>
                        Email
                        <input
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            type="email"
                            required
                        />
                    </label>
                    <label>
                        Password
                        <input
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                            type="password"
                            required
                        />
                    </label>
                    <label>
                        Confirm password
                        <input
                            value={form.password_confirmation}
                            onChange={(e) =>
                                setForm({ ...form, password_confirmation: e.target.value })
                            }
                            type="password"
                            required
                        />
                    </label>
                    <button className="btn primary" type="submit" disabled={loading}>
                        {loading ? 'Creating…' : 'Register'}
                    </button>
                </form>
                <div className="muted">
                    Already have an account? <Link to="/login">Login</Link>
                </div>
            </div>
        </div>
    );
}

