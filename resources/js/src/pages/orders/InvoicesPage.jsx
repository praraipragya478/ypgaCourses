import React, { useEffect, useState } from 'react';
import api from '../../api/client';

export default function InvoicesPage() {
    const [items, setItems] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/invoices')
            .then((res) => setItems(res.data.data || []))
            .catch((err) => setError(err?.response?.data?.message || 'Failed to load invoices'))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div>Loading…</div>;
    if (error) return <div className="alert">{error}</div>;

    return (
        <div>
            <h2>Invoices</h2>
            <div className="table">
                <div className="row head">
                    <div>Invoice</div>
                    <div>Status</div>
                    <div>Issued</div>
                    <div>Paid</div>
                </div>
                {items.map((i) => (
                    <div className="row" key={i.id}>
                        <div>{i.invoice_number}</div>
                        <div>{i.status}</div>
                        <div>{i.issued_at || '-'}</div>
                        <div>{i.paid_at || '-'}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

