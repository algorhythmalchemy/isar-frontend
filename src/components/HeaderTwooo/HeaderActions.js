import { useAuth } from '@/context/AuthContext';
import { Button, Typography } from '@mui/material';

const HeaderActions = ({ otherActions }) => {
  const { login, logout, authenticated, userInfo } = useAuth();
  return (
    <>
      {authenticated ? (
        <>
          <Button
            onClick={() => {
              logout();
              otherActions();
            }}
            color="secondary"
            variant="outlined"
          >
            Logout
          </Button>
        </>
      ) : (
        <Button
          onClick={() => {
            login();
            otherActions();
          }}
          color="primary"
          variant="contained"
        >
          Login
        </Button>
      )}
    </>
  );
};

export default HeaderActions;
