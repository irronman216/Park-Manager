import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    // 'dark', 'light', or 'system'
    const [theme, setTheme] = useState(() => {
        // Strict Black Mode: Default to dark, override any previous light setting
        const stored = localStorage.getItem('theme');
        if (stored === 'light') return 'dark';
        return stored || 'dark';
    });

    const [accentColor, setAccentColor] = useState(() => {
        return localStorage.getItem('accentColor') || '#FFC107'; // Default branding yellow
    });

    useEffect(() => {
        const root = document.documentElement;
        const body = document.body;

        const applyTheme = (targetTheme) => {
            if (targetTheme === 'dark') {
                body.classList.remove('light-mode');
                body.style.backgroundColor = '#050505'; // Fallback
            } else if (targetTheme === 'light') {
                body.classList.add('light-mode');
                body.style.backgroundColor = '#f0f2f5'; // Fallback
            } else {
                const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (systemPrefersDark) {
                    body.classList.remove('light-mode');
                    body.style.backgroundColor = '#050505';
                } else {
                    body.classList.add('light-mode');
                }
            }
        };

        if (theme === 'system') {
            const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            applyTheme(systemPrefersDark ? 'dark' : 'light');

            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            const handleChange = (e) => applyTheme(e.matches ? 'dark' : 'light');
            mediaQuery.addEventListener('change', handleChange);
            return () => mediaQuery.removeEventListener('change', handleChange);
        } else {
            applyTheme(theme);
        }

        localStorage.setItem('theme', theme);
    }, [theme]);

    // Apply Accent Color globally
    useEffect(() => {
        const root = document.documentElement;
        if (accentColor) {
            root.style.setProperty('--accent', accentColor);
            root.style.setProperty('--accent-glow', `${accentColor}33`); 
            root.style.setProperty('--accent-glow-strong', `${accentColor}66`); 
            localStorage.setItem('accentColor', accentColor);
        }
    }, [accentColor]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme, accentColor, setAccentColor }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
