import type { JSX } from "react";
import { Container, Typography } from "@mui/material";
import { useAppSelector } from "../redux/hooks";
import { selectUser } from "../redux/slices/authSlice";
import type { User } from "../types/user";

export default function ChatPage(): JSX.Element {
  const user: User | null = useAppSelector(selectUser);

  return (
    <Container maxWidth="sm">
      <Typography variant="h3" component="h1">
        Chat Page
      </Typography>
      <Typography variant="body1" component="p">
        This is a protected page. You need to be logged in to view it.
      </Typography>
      {user && <Typography variant="body1" component="p">
        Hello, {user.username}!
      </Typography>}
    </Container>
  );
};
