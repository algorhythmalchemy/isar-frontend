import { useAuth } from '@/context/AuthContext';
import { CircularProgress, Container, Typography } from '@mui/material';

export default function ProtectedRoute({ allowedRoles = [], children }) {
  const { keycloak, authenticated, loading } = useAuth();

  if (loading) {
    return (
      <Container sx={{ mt: 10, textAlign: 'center' }}>
        <CircularProgress />
        <Typography mt={2}>Loading...</Typography>
      </Container>
    );
  }

  const clientId = keycloak?.clientId;
  const kcRoles = keycloak?.tokenParsed?.resource_access?.[clientId]?.roles || [];
  const hasRole = allowedRoles.length === 0 || allowedRoles.some((role) => kcRoles.includes(role));

  if (!authenticated || !hasRole) {
    return (
      <Container sx={{ mt: 10 }}>
        <Typography variant="h6" color="error">
          Access Denied: You do not have permission.
        </Typography>
      </Container>
    );
  }

  return children;
}
