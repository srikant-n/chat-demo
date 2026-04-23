import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import type { User } from '../../types/user';

export interface AuthState {
  token: string | null;
  user: User | null;
}

const initialState: AuthState = {
  token: localStorage.getItem('token') || null,
  user: null,
};

const nullState: AuthState = {
  token: null,
  user: null
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state, action: PayloadAction<{token: string; user: {id: string; username: string; email: string}}>){
      state.token = action.payload.token;
      state.user = action.payload.user;
      localStorage.setItem('token', action.payload.token);
    },
    logout(state){
      localStorage.removeItem('token');
      state = nullState;
    },
  },
});

export const { login, logout } = authSlice.actions;

export const selectToken = (state: RootState): AuthState['token'] => state.auth.token;
export const selectUser = (state: RootState): AuthState['user'] => state.auth.user;

export default authSlice.reducer;

