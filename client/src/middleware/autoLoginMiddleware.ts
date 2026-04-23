import { redirect } from "react-router";
import { store } from "../redux/store";
import { selectToken, selectUser } from "../redux/slices/authSlice";
import { autoLogin } from "../services/api";
import type { User } from "../types/user";

/**
 * Auto login middleware.
 * If there is a token but no user, attempt to auto login.
 * If there is a token and a user, redirect to /chat.
 * If there is no token, do nothing.
 */
async function autoLoginMiddleware() {
    const state = store.getState();
    const token = selectToken(state);
    let user = selectUser(state);
    // auto login
    if (token && !user) {
        try {
            const userData: { token: string; user: User } = await autoLogin(token);
            store.dispatch({ type: 'auth/login', payload: userData });
        } catch (e) {
            store.dispatch({ type: 'auth/logout' });
            throw redirect("/auth/login");
        }
    }
}

export default autoLoginMiddleware;