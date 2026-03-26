import React, { useEffect, useState } from 'react';
import api from '../../api/client';

export default function PaymentsPage() {
    const [items, setItems] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/payments')
            .then((res) => setItems(res.data.data || []))
            .catch((err) => setError(err?.response?.data?.message || 'Failed to load payments'))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div>Loading…</div>;
    if (error) return <div className="alert">{error}</div>;

    return (
        <div>
            <h2>Payments</h2>
            <div className="table">
                <div className="row head">
                    <div>Provider</div>
                    <div>Status</div>
                    <div>Amount</div>
                    <div>Paid At</div>
                </div>
                {items.map((p) => (
                    <div className="row" key={p.id}>
                        <div>{p.provider || '-'}</div>
                        <div>{p.status}</div>
                        <div>
                            {p.currency} {((p.amount_cents || 0) / 100).toFixed(2)}
                        </div>
                        <div>{p.paid_at || '-'}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

