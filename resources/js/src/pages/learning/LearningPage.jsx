import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/client';

export default function LearningPage() {
    const [courses, setCourses] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/learning')
            .then((res) => setCourses(res.data.courses || []))
            .catch((err) => setError(err?.response?.data?.message || 'Failed to load learning'))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div>Loading…</div>;
    if (error) return <div className="alert">{error}</div>;

    return (
        <div>
            <h2>Learning</h2>
            <div className="grid cards">
                {courses.map((c) => (
                    <div className="card" key={c.id}>
                        <div className="strong">{c.title}</div>
                        <div className="muted">{c.level || '-'}</div>
                        <div className="mt">
                            Progress: {c.progress.lessons_watched}/{c.progress.lessons_total}
                        </div>
                        <div className="mt">
                            <Link className="btn" to={`/learning/courses/${c.id}`}>
                                Open
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
            {!courses.length ? <div className="muted mt">No enrolled courses yet.</div> : null}
        </div>
    );
}

