import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { useRouter } from 'next/router';
import { Box, Checkbox, FormControlLabel, IconButton, Stack, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import routes from '@/utils/routes';

const instructions = [
  'Ensure that all information entered corresponds to your institution’s official records.',
  'Enter a valid email ID and mobile number of the Head of Institution or authorized representative. These will be used for all official communication.',
  'Each institution must register only once. Duplicate registrations may lead to delays in processing.',
  'Review all the details carefully before submitting the form. Once submitted, you will receive a verification link via email.',
];

export default function TnCSignUpDialog({ open, setOpen }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const router = useRouter();
  const [checkedItems, setCheckedItems] = React.useState(
    new Array(instructions.length).fill(false),
  );
  const resetCheckedItems = () => setCheckedItems(new Array(instructions.length).fill(false));

  const handleCheckboxChange = (index) => {
    const newChecked = [...checkedItems];
    newChecked[index] = !newChecked[index];
    setCheckedItems(newChecked);
  };

  const handleClose = () => {
    setOpen(false);
    resetCheckedItems();
  };

  return (
    <Dialog open={open} maxWidth="lg" fullWidth slotProps={{ sx: { borderRadius: 4, p: 2 } }}>
      <DialogTitle
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pb: 0,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            backgroundColor: '#e0e7ff',
            p: 1,
            borderRadius: 1,
            fontWeight: 'bold',
          }}
        >
          Eligibility Criteria
        </Typography>
        <IconButton onClick={handleClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2 }}>
          Instructions
        </Typography>

        <Stack spacing={2} mt={2}>
          {instructions.map((text, index) => (
            <FormControlLabel
              key={index}
              control={
                <Checkbox
                  checked={checkedItems[index]}
                  onChange={() => handleCheckboxChange(index)}
                />
              }
              label={<Typography sx={{ color: 'text.primary' }}>{text}</Typography>}
            />
          ))}
        </Stack>

        <Box mt={4} display="flex" justifyContent="flex-end">
          <Button
            variant="contained"
            color="primary"
            disabled={!checkedItems.every(Boolean)}
            onClick={() => {
              router.push(`${routes.REGISTER}`);
              handleClose();
            }}
            autoFocus
          >
            Continue
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
