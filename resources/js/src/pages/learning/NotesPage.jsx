import React, { useEffect, useState } from 'react';
import api from '../../api/client';

export default function NotesPage() {
    const [items, setItems] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [body, setBody] = useState('');

    async function load() {
        const res = await api.get('/notes');
        setItems(res.data.data || []);
    }

    useEffect(() => {
        load()
            .catch((err) => setError(err?.response?.data?.message || 'Failed to load notes'))
            .finally(() => setLoading(false));
    }, []);

    async function addNote(e) {
        e.preventDefault();
        setError('');
        try {
            await api.post('/notes', { body });
            setBody('');
            await load();
        } catch (err) {
            setError(err?.response?.data?.message || 'Failed to create note');
        }
    }

    async function removeNote(id) {
        await api.delete(`/notes/${id}`);
        await load();
    }

    if (loading) return <div>Loading…</div>;

    return (
        <div>
            <h2>My Notes</h2>
            {error ? <div className="alert">{error}</div> : null}

            <form className="form inline" onSubmit={addNote}>
                <input
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Write a note…"
                    required
                />
                <button className="btn primary" type="submit">
                    Add
                </button>
            </form>

            <div className="list mt">
                {items.map((n) => (
                    <div className="list-item" key={n.id}>
                        <div className="grow">{n.body}</div>
                        <button className="btn" onClick={() => removeNote(n.id)}>
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

