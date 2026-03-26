import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../api/client';
import { clearToken, getToken, setToken } from './tokenStore';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [token, setTokenState] = useState(getToken());
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(Boolean(getToken()));

    useEffect(() => {
        const t = getToken();
        if (!t) {
            setLoading(false);
            setUser(null);
            return;
        }

        api.get('/auth/me')
            .then((res) => setUser(res.data.user))
            .catch(() => {
                clearToken();
                setTokenState(null);
                setUser(null);
            })
            .finally(() => setLoading(false));
    }, []);

    async function login({ email, password }) {
        const res = await api.post('/auth/login', { email, password });
        setToken(res.data.token);
        setTokenState(res.data.token);
        setUser(res.data.user);
    }

    async function register({ name, email, password, password_confirmation }) {
        const res = await api.post('/auth/register', {
            name,
            email,
            password,
            password_confirmation,
        });
        setToken(res.data.token);
        setTokenState(res.data.token);
        setUser(res.data.user);
    }

    async function logout() {
        try {
            await api.post('/auth/logout');
        } finally {
            clearToken();
            setTokenState(null);
            setUser(null);
        }
    }

    const value = useMemo(
        () => ({ token, user, loading, login, register, logout }),
        [token, user, loading]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    return useContext(AuthContext);
}

