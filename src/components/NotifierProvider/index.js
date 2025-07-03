import { closeSnackbar, SnackbarProvider } from "notistack";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import InfoIcon from "@mui/icons-material/Info";
import WarningIcon from "@mui/icons-material/Warning";
import { IconButton } from "@mui/material";

const iconVariant = {
  success: <CheckCircleIcon sx={{ mr: 1 }} color="inherit" />,
  error: <ErrorIcon sx={{ mr: 1 }} color="inherit" />,
  warning: <WarningIcon sx={{ mr: 1 }} color="inherit" />,
  info: <InfoIcon sx={{ mr: 1 }} color="inherit" />,
};

export default function NotifierProvider({ children }) {
  return (
    <SnackbarProvider
      maxSnack={3}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      autoHideDuration={27000}
      preventDuplicate
      iconVariant={iconVariant}
      action={(snackbarId) => (
        <IconButton
          onClick={() => closeSnackbar(snackbarId)}
          color="inherit"
          size="small"
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      )}
    >
      {children}
    </SnackbarProvider>
  );
}
