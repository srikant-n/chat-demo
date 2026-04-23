import { login as loginAction, logout as logoutAction, selectToken, selectUser } from '../../redux/slices/authSlice';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { login, register } from '../../services/api';
import { useState } from 'react';
import { Button, TextField, Typography, Stack } from '@mui/material';
import { useNavigate, useSearchParams } from 'react-router';
import type { AppDispatch } from '../../redux/store';
import type { NullableUser } from '../../types/user';

/**
 * A form for logging in or registering a user.
 * @param {boolean} useRegister - Whether to use the register form instead of login form.
 * @returns {JSX.Element} The AuthForm component.
 */
const AuthForm = ({ useRegister = false }) => {
    const dispatch: AppDispatch = useAppDispatch();
    const navigate = useNavigate();
    const searchParams: URLSearchParams = useSearchParams()[0];
    const [loginData, setLoginData] = useState({ email: '', password: '', username: '' });
    const [errors, setErrors] = useState<Record<string, string>>({});

    const token: string | null = useAppSelector(selectToken);
    const user: NullableUser = useAppSelector(selectUser);

    function updateLoginData(e: React.ChangeEvent<HTMLInputElement>) {
        setLoginData({ ...loginData, [e.target.name]: e.target.value });
    }

    // Handle form submission and validation
    function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        const currentErrors: Record<string, string> = {};

        if (useRegister) {
            if (loginData.username) {
                const usernameRegex = /^[a-zA-Z0-9_-]{4,16}$/;
                if (!usernameRegex.test(loginData.username)) {
                    currentErrors.username = 'Username must be between 4 and 16 characters and contain only letters, numbers, underscores or hyphens';
                }
            } else {
                currentErrors.username = 'Username is required';
            }
        }

        if (!loginData.email) {
            currentErrors.email = 'Email is required';
        } else {
            const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z]{2,5}$/;
            if (!emailRegex.test(loginData.email)) {
                currentErrors.email = 'Invalid email address';
            }
        }

        if (!loginData.password) {
            currentErrors.password = 'Password is required';
        }

        setErrors(currentErrors);
        if (Object.keys(currentErrors).length > 0) {
            return; // don't submit if there are errors
        }

        if (useRegister) {
            register(loginData.username, loginData.email, loginData.password)
                .then((data) => {
                    dispatch(loginAction({ token: data.token, user: data.user }));
                    navigate(searchParams.get('redirect') || '/');
                })
                .catch(() => {
                    errors.failure = "Failed to register, please try again"
                });
        } else {
            login(loginData.email, loginData.password)
                .then((data) => {
                    dispatch(loginAction({ token: data.token, user: data.user }));
                    navigate(searchParams.get('redirect') || '/');
                })
                .catch(() => {
                    errors.failure = "Failed to login, please try again"
                });
        }
    }

    return (
        <div>
            <Stack component="form" onSubmit={onSubmit} gap={2} >
                {useRegister && <TextField label="Username" variant="outlined" name="username" value={loginData.username} onChange={updateLoginData} error={!!errors.username} helperText={errors.username || undefined} />}
                <TextField label="Email" variant="outlined" type="email" name="email" value={loginData.email} onChange={updateLoginData} error={!!errors.email} helperText={errors.email || undefined} />
                <TextField label="Password" variant="outlined" type="password" name="password" value={loginData.password} onChange={updateLoginData} error={!!errors.password} helperText={errors.password || undefined} />
                <Button type="submit" variant="contained" color="primary">
                    {useRegister ? 'Register' : 'Login'}
                </Button>
            </Stack>
            {errors.failure && <Typography variant="body1" color="error">{errors.failure}</Typography>}
            {token && user && <>
                <Typography variant="body1">Hello, {user.username}</Typography>
                <Button onClick={() => dispatch(logoutAction())}>Logout</Button>

            </>}
        </div>
    );
};

export default AuthForm;