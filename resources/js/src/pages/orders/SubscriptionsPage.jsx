import React, { useEffect, useState } from 'react';
import api from '../../api/client';

export default function SubscriptionsPage() {
    const [items, setItems] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/subscriptions')
            .then((res) => setItems(res.data.data || []))
            .catch((err) => setError(err?.response?.data?.message || 'Failed to load subscriptions'))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div>Loading…</div>;
    if (error) return <div className="alert">{error}</div>;

    return (
        <div>
            <h2>My Subscriptions</h2>
            <div className="table">
                <div className="row head">
                    <div>Plan</div>
                    <div>Status</div>
                    <div>Starts</div>
                    <div>Ends</div>
                </div>
                {items.map((s) => (
                    <div className="row" key={s.id}>
                        <div>{s.plan_name}</div>
                        <div>{s.status}</div>
                        <div>{s.starts_at || '-'}</div>
                        <div>{s.ends_at || '-'}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

