import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../api/client';

export default function CoursePage() {
    const { courseId } = useParams();
    const [course, setCourse] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(`/learning/courses/${courseId}`)
            .then((res) => setCourse(res.data.data || res.data))
            .catch((err) => setError(err?.response?.data?.message || 'Failed to load course'))
            .finally(() => setLoading(false));
    }, [courseId]);

    if (loading) return <div>Loading…</div>;
    if (error) return <div className="alert">{error}</div>;
    if (!course) return <div className="muted">Not found</div>;

    return (
        <div>
            <h2>{course.title}</h2>
            {course.description ? <div className="muted">{course.description}</div> : null}

            <h3 className="mt">Lessons</h3>
            <div className="table">
                <div className="row head">
                    <div>#</div>
                    <div>Title</div>
                    <div>Duration</div>
                </div>
                {(course.lessons || []).map((l) => (
                    <div className="row" key={l.id}>
                        <div>{l.position}</div>
                        <div>{l.title}</div>
                        <div>{l.duration_seconds ? `${l.duration_seconds}s` : '-'}</div>
                    </div>
                ))}
            </div>

            <h3 className="mt">Assignments</h3>
            <div className="table">
                <div className="row head">
                    <div>Title</div>
                    <div>Due</div>
                </div>
                {(course.assignments || []).map((a) => (
                    <div className="row" key={a.id}>
                        <div>{a.title}</div>
                        <div>{a.due_at || '-'}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

