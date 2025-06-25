// hooks/useNotifier.js
import { useSnackbar } from 'notistack';

export default function useNotifier() {
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();

  const notify = ({
    message,
    variant = 'default',
    autoHideDuration = 7000,
    preventDuplicate = true,
    ...options
  }) => {
    enqueueSnackbar(message, {
      variant,
      autoHideDuration,
      preventDuplicate,
      ...options,
    });
  };

  return { notify, closeSnackbar };
}

/* 
How to use
 notify({
          message: ` ${error.response.data?.message || 'An unexpected server error occurred.'}`,
          variant: 'error',
          anchorOrigin: {
            vertical: 'bottom',
            horizontal: 'center',
          },
        });
*/
