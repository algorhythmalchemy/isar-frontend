import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import React from 'react';

export default function FeildShower({ title, answered, total }) {
  return (
    <Box
      sx={{
        width: '100%',
        height: { xs: 'auto', sm: 44 },
        backgroundColor: '#d2dfff',
        // borderRadius: '10px',
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 1,
        mt: 3,
        px: { xs: 2, sm: 4, md: 6, lg: 10, xl: 20 },
        py: { xs: 1, sm: 0 },
      }}
    >
      <Typography
        variant="body1"
        sx={{
          fontFamily: 'Noto Sans, Helvetica, Arial, sans-serif',
          color: '#162f6a',
          fontSize: { xs: 14, sm: 16 },
          textAlign: { xs: 'center', sm: 'left' },
        }}
      >
        {title}
      </Typography>

      <Typography
        variant="body1"
        sx={{
          fontFamily: 'Noto Sans, Helvetica, Arial, sans-serif',
          color: '#162f6a',
          fontSize: { xs: 14, sm: 16 },
          textAlign: { xs: 'center', sm: 'right' },
        }}
      >
        No. of questions answered: {answered}/{total}
      </Typography>
    </Box>
  );
}
