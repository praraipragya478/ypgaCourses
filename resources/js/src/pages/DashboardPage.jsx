import React, { useEffect, useState } from 'react';
import api from '../api/client';

export default function DashboardPage() {
    const [data, setData] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/dashboard')
            .then((res) => setData(res.data))
            .catch((err) => setError(err?.response?.data?.message || 'Failed to load dashboard'))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div>Loading…</div>;
    if (error) return <div className="alert">{error}</div>;

    return (
        <div>
            <h2>Dashboard</h2>
            <div className="grid cards">
                <div className="card">
                    <div className="muted">Active Subscriptions</div>
                    <div className="big">{data?.stats?.active_subscriptions_count ?? 0}</div>
                </div>
                <div className="card">
                    <div className="muted">Orders</div>
                    <div className="big">{data?.stats?.orders_count ?? 0}</div>
                </div>
                <div className="card">
                    <div className="muted">Notes</div>
                    <div className="big">{data?.stats?.notes_count ?? 0}</div>
                </div>
                <div className="card">
                    <div className="muted">Lessons watched today</div>
                    <div className="big">{data?.stats?.lessons_watched_today ?? 0}</div>
                </div>
            </div>

            <h3 className="mt">Recent Orders</h3>
            <div className="table">
                <div className="row head">
                    <div>Order</div>
                    <div>Status</div>
                    <div>Total</div>
                    <div>Placed</div>
                </div>
                {(data?.recent_orders || []).map((o) => (
                    <div className="row" key={o.id}>
                        <div>{o.order_number}</div>
                        <div>{o.status}</div>
                        <div>
                            {o.currency} {((o.total_cents || 0) / 100).toFixed(2)}
                        </div>
                        <div>{o.placed_at || o.created_at}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

