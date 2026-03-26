import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/client';

export default function QuizPage() {
    const { quizId } = useParams();
    const navigate = useNavigate();
    const [quiz, setQuiz] = useState(null);
    const [answers, setAnswers] = useState({});
    const [attemptId, setAttemptId] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            const res = await api.get(`/quizzes/${quizId}`);
            const payload = res.data.data || res.data;
            setQuiz(payload);
            setLoading(false);
        }

        load().catch((err) => {
            setError(err?.response?.data?.message || 'Failed to load quiz');
            setLoading(false);
        });
    }, [quizId]);

    async function startAttempt() {
        setError('');
        try {
            const res = await api.post('/quiz-attempts', { quiz_id: Number(quizId) });
            const attempt = res.data.data || res.data;
            setAttemptId(attempt.id);
        } catch (err) {
            setError(err?.response?.data?.message || 'Failed to start attempt');
        }
    }

    function select(questionId, optionId) {
        setAnswers({ ...answers, [questionId]: optionId });
    }

    async function submit() {
        if (!attemptId) return;
        setError('');
        try {
            const payload = {
                answers: Object.entries(answers).map(([question_id, option_id]) => ({
                    question_id: Number(question_id),
                    option_id: option_id ? Number(option_id) : null,
                })),
            };
            await api.post(`/quiz-attempts/${attemptId}/submit`, payload);
            navigate('/my-results');
        } catch (err) {
            setError(err?.response?.data?.message || 'Failed to submit');
        }
    }

    if (loading) return <div>Loading…</div>;
    if (error) return <div className="alert">{error}</div>;
    if (!quiz) return <div className="muted">Not found</div>;

    return (
        <div>
            <h2>{quiz.title}</h2>
            {quiz.description ? <div className="muted">{quiz.description}</div> : null}

            <div className="mt">
                {!attemptId ? (
                    <button className="btn primary" onClick={startAttempt}>
                        Start attempt
                    </button>
                ) : (
                    <div className="muted">Attempt #{attemptId} started</div>
                )}
            </div>

            <div className="mt">
                {(quiz.questions || []).map((q) => (
                    <div className="card" key={q.id}>
                        <div className="strong">{q.prompt}</div>
                        <div className="muted">Points: {q.points}</div>
                        <div className="mt">
                            {(q.options || []).map((o) => (
                                <label key={o.id} className="radio">
                                    <input
                                        type="radio"
                                        name={`q_${q.id}`}
                                        disabled={!attemptId}
                                        checked={answers[q.id] === o.id}
                                        onChange={() => select(q.id, o.id)}
                                    />
                                    {o.option_text}
                                </label>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt">
                <button className="btn primary" onClick={submit} disabled={!attemptId}>
                    Submit
                </button>
            </div>
        </div>
    );
}

