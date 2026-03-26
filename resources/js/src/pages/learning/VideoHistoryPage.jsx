import React, { useEffect, useState } from 'react';
import api from '../../api/client';

export default function VideoHistoryPage() {
    const [items, setItems] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/video-history')
            .then((res) => setItems(res.data.data || []))
            .catch((err) => setError(err?.response?.data?.message || 'Failed to load history'))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div>Loading…</div>;
    if (error) return <div className="alert">{error}</div>;

    return (
        <div>
            <h2>Video History</h2>
            <div className="table">
                <div className="row head">
                    <div>Lesson ID</div>
                    <div>Watched</div>
                    <div>Last watched</div>
                </div>
                {items.map((h) => (
                    <div className="row" key={h.id}>
                        <div>{h.lesson_id}</div>
                        <div>{h.watched_seconds}s</div>
                        <div>{h.last_watched_at || h.updated_at}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

