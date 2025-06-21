'use client';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { nextAlert } from '@/store/alertSlice';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import CloseIcon from '@mui/icons-material/Close';

export default function GlobalAlert() {
  const dispatch = useDispatch();
  const alert = useSelector((state) => state.alert.current);

  useEffect(() => {
    if (alert) {
      const timer = setTimeout(() => dispatch(nextAlert()), 3000);
      return () => clearTimeout(timer);
    }
  }, [alert, dispatch]);

  if (!alert) return null;

  const { message, severity = 'info', position } = alert;
  const fallbackPosition = { top: 100, left: window.innerWidth - 350 };

  const stylePosition = position || fallbackPosition;

  return (
    <Box
      sx={{
        position: 'absolute',
        zIndex: 9999,
        top: stylePosition.top,
        left: stylePosition.left,
        maxWidth: 300,
        pointerEvents: 'none',
      }}
    >
      <Collapse in={true}>
        <Alert
          severity={severity}
          sx={{ pointerEvents: 'all' }}
          action={
            <IconButton aria-label="close" size="small" onClick={() => dispatch(nextAlert())}>
              <CloseIcon fontSize="inherit" />
            </IconButton>
          }
        >
          <Typography variant="body2">
            <strong>{message}</strong>
          </Typography>
        </Alert>
      </Collapse>
    </Box>
  );
}
