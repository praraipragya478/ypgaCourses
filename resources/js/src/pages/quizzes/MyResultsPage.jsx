import React, { useEffect, useState } from 'react';
import api from '../../api/client';

export default function MyResultsPage() {
    const [items, setItems] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/quiz-attempts')
            .then((res) => setItems(res.data.data || res.data?.data || []))
            .catch((err) => setError(err?.response?.data?.message || 'Failed to load results'))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div>Loading…</div>;
    if (error) return <div className="alert">{error}</div>;

    return (
        <div>
            <h2>My Results</h2>
            <div className="table">
                <div className="row head">
                    <div>Attempt</div>
                    <div>Quiz</div>
                    <div>Status</div>
                    <div>Score</div>
                </div>
                {items.map((a) => (
                    <div className="row" key={a.id}>
                        <div>#{a.id}</div>
                        <div>{a.quiz?.title || a.quiz_id}</div>
                        <div>{a.status}</div>
                        <div>
                            {a.score}/{a.max_score}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

