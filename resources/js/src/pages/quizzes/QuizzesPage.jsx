import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/client';

export default function QuizzesPage() {
    const [items, setItems] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/quizzes')
            .then((res) => setItems(res.data.data || []))
            .catch((err) => setError(err?.response?.data?.message || 'Failed to load quizzes'))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div>Loading…</div>;
    if (error) return <div className="alert">{error}</div>;

    return (
        <div>
            <h2>Quizzes</h2>
            <div className="table">
                <div className="row head">
                    <div>Title</div>
                    <div>Course ID</div>
                    <div></div>
                </div>
                {items.map((q) => (
                    <div className="row" key={q.id}>
                        <div>{q.title}</div>
                        <div>{q.course_id}</div>
                        <div>
                            <Link className="btn" to={`/quizzes/${q.id}`}>
                                Open
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

