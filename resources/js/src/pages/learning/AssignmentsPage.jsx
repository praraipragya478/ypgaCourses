import React, { useEffect, useState } from 'react';
import api from '../../api/client';

export default function AssignmentsPage() {
    const [items, setItems] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    async function load() {
        const res = await api.get('/assignments');
        setItems(res.data.data || []);
    }

    useEffect(() => {
        load()
            .catch((err) =>
                setError(err?.response?.data?.message || 'Failed to load assignments')
            )
            .finally(() => setLoading(false));
    }, []);

    async function complete(id) {
        await api.post(`/assignments/${id}/complete`);
        await load();
    }

    if (loading) return <div>Loading…</div>;
    if (error) return <div className="alert">{error}</div>;

    return (
        <div>
            <h2>Assignments</h2>
            <div className="table">
                <div className="row head">
                    <div>Title</div>
                    <div>Due</div>
                    <div>Status</div>
                    <div></div>
                </div>
                {items.map((a) => (
                    <div className="row" key={a.id}>
                        <div>{a.title}</div>
                        <div>{a.due_at || '-'}</div>
                        <div>{a.is_completed ? 'Completed' : 'Pending'}</div>
                        <div>
                            {!a.is_completed ? (
                                <button className="btn" onClick={() => complete(a.id)}>
                                    Mark complete
                                </button>
                            ) : null}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

