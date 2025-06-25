import { useRef } from 'react';
import { useDispatch } from 'react-redux';
import { Button, Stack } from '@mui/material';

import { enqueueAlert } from '@/store/alertSlice';
import getAlertPosition from '@/utils/getAlertPosition';

export default function ButtonWithAlert() {
  const dispatch = useDispatch();

  const refs = {
    default: useRef(),
    error: useRef(),
    warning: useRef(),
    info: useRef(),
    success: useRef(),
  };

  const handleClick = (type) => {
    const ref = refs[type];
    const position = getAlertPosition(ref);

    dispatch(
      enqueueAlert({
        id: `alert-${type}`, // unique ID to prevent duplication
        message: `This is a ${type} alert!`,
        severity: type === 'default' ? 'info' : type,
        position,
      }),
    );
  };

  return (
    <Stack spacing={2} direction="column">
      <Button ref={refs.default} onClick={() => handleClick('default')} variant="contained">
        Show Default (fallback to info)
      </Button>
      <Button
        ref={refs.error}
        onClick={() => handleClick('error')}
        variant="contained"
        color="error"
      >
        Show Error
      </Button>
      <Button
        ref={refs.warning}
        onClick={() => handleClick('warning')}
        variant="contained"
        color="warning"
      >
        Show Warning
      </Button>
      <Button ref={refs.info} onClick={() => handleClick('info')} variant="contained" color="info">
        Show Info
      </Button>
      <Button
        ref={refs.success}
        onClick={() => handleClick('success')}
        variant="contained"
        color="success"
      >
        Show Success
      </Button>
    </Stack>
  );
}
