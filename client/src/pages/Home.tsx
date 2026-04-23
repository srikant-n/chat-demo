import { Link as RouterLink, useNavigate } from 'react-router';
import { useAppSelector, useAppDispatch } from '../redux/hooks';
import { selectUser } from '../redux/slices/authSlice';
import { logout as logoutAction } from '../redux/slices/authSlice';
import { Button, Container, Typography, Link, Box } from '@mui/material';
import type { User } from '../types/user';
import type { AppDispatch } from '../redux/store';

const userContainer = (user: User, dispatch: AppDispatch) => {
  const navigate = useNavigate();
  const onLogout = () => {
    dispatch(logoutAction());
    navigate(0); 
  }
  return (<Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 2 }}>
    <Typography variant="body1" align="center" gutterBottom>
      Hello, {user.username}
    </Typography>
    <Link component={RouterLink} to="/chat">
      <Typography variant="button" align="center" gutterBottom>
        Chat
      </Typography>
    </Link>
    <Button onClick={onLogout}>Logout</Button>
  </Box>);
}

const guestContainer = () => {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 2 }}>
      <Link component={RouterLink} to="/auth/login" >
        Login
      </Link>
      <Typography variant="body1">
        or
      </Typography>
      <Link component={RouterLink} to="/auth/register">
        Register
      </Link>
    </Box>
  );
}

export default function Home() {
  const user: User | null = useAppSelector(selectUser);
  const dispatch: AppDispatch = useAppDispatch();

  return (
    <Container maxWidth="md">
      <Typography variant="h1" align="center" gutterBottom>
        Chat Demo
      </Typography>
      <Typography variant="h5" align="center" gutterBottom>
        Welcome to the chat demo homepage
      </Typography>
      {user ? userContainer(user, dispatch) : guestContainer()}
    </Container>
  );
}
