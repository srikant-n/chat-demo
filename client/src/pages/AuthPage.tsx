import { Link as RouterLink, useLoaderData } from 'react-router';
import { Container, Typography, Link } from '@mui/material';
import AuthForm from '../components/auth/AuthForm';
import type { JSX } from 'react';

export default function AuthPage(): JSX.Element {
  const useRegister: boolean = useLoaderData()?.useRegister;

  return (
    <Container maxWidth="md">
      <AuthForm useRegister={useRegister} />
      <Typography variant="body1" align="center" gutterBottom>
        {useRegister ? (
          <>Already have an account? <Link component={RouterLink} to="/auth/login">Login here</Link></>
        ) : (
          <>Don't have an account? <Link component={RouterLink} to="/auth/register">Register here</Link></>
        )}
      </Typography>
    </Container>
  )
}

