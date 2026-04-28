'use client';

export const setToken = (token: string) => localStorage.setItem('token', token);
export const clearToken = () => localStorage.removeItem('token');
export const getToken = () => localStorage.getItem('token');
export const isLoggedIn = () => !!getToken();
