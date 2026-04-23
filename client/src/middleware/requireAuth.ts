import { redirect } from "react-router";
import { store } from "../redux/store";
import { selectToken, selectUser } from "../redux/slices/authSlice";

/**
 * Middleware to check if user is logged in.
 * If not, redirect to /auth.
 */
async function requireAuth() {
  const state = store.getState();
  const token = selectToken(state);
  const user = selectUser(state);

  if (!token || !user) {
    throw redirect("/auth/login?redirect=" + window.location.pathname);
  }
};

export default requireAuth;