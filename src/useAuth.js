import { useState, useEffect } from 'react';

// Simple password hash function (for demo - use bcrypt in production)
const hashPassword = (password) => {
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
        const char = password.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return hash.toString();
};

// Default admin credentials (change these!)
const ADMIN_EMAIL = 'admin@lumina.com';
const ADMIN_PASSWORD_HASH = hashPassword('admin123'); // Change this password!

const SESSION_KEY = 'lumina_admin_session';
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

export const useAuth = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // Check for existing session on mount
    useEffect(() => {
        checkSession();
    }, []);

    const checkSession = () => {
        try {
            const session = localStorage.getItem(SESSION_KEY);
            if (session) {
                const sessionData = JSON.parse(session);
                const now = new Date().getTime();

                // Check if session is still valid
                if (sessionData.expiresAt > now) {
                    setIsAuthenticated(true);
                } else {
                    // Session expired
                    logout();
                }
            }
        } catch (error) {
            console.error('Session check error:', error);
            logout();
        } finally {
            setIsLoading(false);
        }
    };

    const login = (email, password) => {
        // Validate credentials
        const passwordHash = hashPassword(password);

        if (email === ADMIN_EMAIL && passwordHash === ADMIN_PASSWORD_HASH) {
            // Create session
            const expiresAt = new Date().getTime() + SESSION_DURATION;
            const sessionData = {
                email,
                loginTime: new Date().getTime(),
                expiresAt
            };

            localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
            setIsAuthenticated(true);
            return { success: true };
        } else {
            return {
                success: false,
                error: 'Invalid email or password'
            };
        }
    };

    const logout = () => {
        localStorage.removeItem(SESSION_KEY);
        setIsAuthenticated(false);
    };

    const getSession = () => {
        try {
            const session = localStorage.getItem(SESSION_KEY);
            return session ? JSON.parse(session) : null;
        } catch {
            return null;
        }
    };

    return {
        isAuthenticated,
        isLoading,
        login,
        logout,
        getSession
    };
};
