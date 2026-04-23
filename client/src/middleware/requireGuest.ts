import {redirect} from "react-router";
import {store} from "../redux/store";
import {selectToken, selectUser} from "../redux/slices/authSlice";

/**
 * Middleware to check if user is a guest.
 * If not, redirect to /chat.
 */
async function requireGuest() {
  const state = store.getState();
  const token = selectToken(state);
  const user = selectUser(state);

  if (token || user) {
    throw redirect("/chat");
  }
};

export default requireGuest;