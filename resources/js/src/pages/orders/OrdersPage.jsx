import React, { useEffect, useState } from 'react';
import api from '../../api/client';

export default function OrdersPage() {
    const [items, setItems] = useState([]);
    const [meta, setMeta] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/orders')
            .then((res) => {
                setItems(res.data.data || []);
                setMeta(res.data.meta || null);
            })
            .catch((err) => setError(err?.response?.data?.message || 'Failed to load orders'))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div>Loading…</div>;
    if (error) return <div className="alert">{error}</div>;

    return (
        <div>
            <h2>Orders</h2>
            <div className="table">
                <div className="row head">
                    <div>Order</div>
                    <div>Status</div>
                    <div>Total</div>
                    <div>Placed</div>
                </div>
                {items.map((o) => (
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
            {meta ? (
                <div className="muted mt">
                    Page {meta.current_page} of {meta.last_page} (total {meta.total})
                </div>
            ) : null}
        </div>
    );
}

