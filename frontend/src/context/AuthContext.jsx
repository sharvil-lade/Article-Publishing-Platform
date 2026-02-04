import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../api';
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext(null);

/**
 * AuthProvider Component
 * 
 * Manages the global authentication state of the application.
 * - Checks for existing token in localStorage on mount.
 * - Provides login, register, and logout functions to children.
 */
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check for stored token on application start
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const decoded = jwtDecode(token);
                // Verify token validity by fetching user details
                api.get('/users/me')
                    .then(res => setUser(res.data))
                    .catch(() => {
                        localStorage.removeItem('token');
                        setUser(null);
                    })
                    .finally(() => setLoading(false));
            } catch (e) {
                localStorage.removeItem('token');
                setLoading(false);
            }
        } else {
            setLoading(false);
        }
    }, []);

    // Login function: Authenticates with backend and saves token
    const login = async (username, password) => {
        const formData = new FormData();
        formData.append('username', username);
        formData.append('password', password);

        const response = await api.post('/token', formData);
        localStorage.setItem('token', response.data.access_token);
        const userRes = await api.get('/users/me');
        setUser(userRes.data);
    };

    // Register function: Creates a new user
    const register = async (username, email, password) => {
        await api.post('/register', { username, email, password });
    };

    // Logout function: Clears token and user state
    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
