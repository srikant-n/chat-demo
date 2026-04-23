import { createBrowserRouter } from 'react-router';
import requireAuth from './middleware/requireAuth';
import requireGuest from './middleware/requireGuest';
import autoLoginMiddleware from './middleware/autoLoginMiddleware';
import Home from './pages/Home';
import ChatPage from './pages/ChatPage';
import AuthPage from './pages/AuthPage';


const router = createBrowserRouter([
    {
        path: '/',
        middleware: [autoLoginMiddleware],
        children: [
            {
                index: true,
                Component: Home,
            },
            {
                path: '/auth/login',
                Component: AuthPage,
                middleware: [requireGuest]
            },
            {
                path: '/auth/register',
                Component: AuthPage,
                loader: () => ({ useRegister: true }),
                middleware: [requireGuest],

            },
            {
                path: '/chat',
                middleware: [requireAuth],
                Component: ChatPage,
            },
        ]
    },

]);

export default router;