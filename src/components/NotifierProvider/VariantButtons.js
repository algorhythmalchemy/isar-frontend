// components/VariantButtons.js
import { Button, Stack } from '@mui/material';
import useNotifier from './useNotifier';

export default function VariantButtons() {
  const { notify } = useNotifier();

  return (
    <Stack spacing={2} direction="column">
      <Button
        variant="contained"
        color="primary"
        onClick={() => notify({ message: 'Default notification', variant: 'default' })}
      >
        Show Default
      </Button>

      <Button
        variant="contained"
        color="success"
        onClick={() => notify({ message: 'Success! Operation completed.', variant: 'success' })}
      >
        Show Success
      </Button>

      <Button
        variant="contained"
        color="error"
        onClick={() => notify({ message: 'Error occurred during save.', variant: 'error' })}
      >
        Show Error
      </Button>

      <Button
        variant="contained"
        color="warning"
        onClick={() => notify({ message: 'Warning: Check your inputs.', variant: 'warning' })}
      >
        Show Warning
      </Button>

      <Button
        variant="contained"
        color="info"
        onClick={() => notify({ message: 'Info: This is just FYI.', variant: 'info' })}
      >
        Show Info
      </Button>
    </Stack>
  );
}
