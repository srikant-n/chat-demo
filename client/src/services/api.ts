import type { User } from "../types/user";
const API_URL = import.meta.env.VITE_API_URL;

/**
 * 
 * @param email {string}
 * @param password {string}
 * @returns {Promise<{ token: string; user: User }>}
 */
export async function login(email: string, password: string): Promise<{ token: string; user: User }> {
    const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (res.ok) {
        return data;
    } else {
        throw new Error(data.errors[0].msg);
    }
}

/**
 * 
 * @param token {string}
 * @returns {Promise<{ token: string; user: User }>}
 */
export async function autoLogin(token: string): Promise<{ token: string; user: User }> {
    const res = await fetch(`${API_URL}/api/auth/auto-login`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'x-auth-token': token
        }
    });
    const data = await res.json();
    if (res.ok) {
        return data;
    } else {
        throw new Error(data.errors[0].msg);
    }
}

/**
 * 
 * @param username {string}
 * @param email {string}
 * @param password {string}
 * @returns {Promise<{ token: string; user: User }>}
 */
export async function register(username: string, email: string, password: string): Promise<{ token: string; user: User }> {
    const res = await fetch(`${API_URL}api/auth/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, email, password })
    });
    const data = await res.json();
    if (res.ok) {
        return data;
    } else {
        throw new Error(data.errors[0].msg);
    }
}
