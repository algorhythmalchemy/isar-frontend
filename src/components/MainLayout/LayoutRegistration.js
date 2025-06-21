import React from 'react';
import { Box, Container, Grid, Paper, Typography } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

export default function LayoutRegistration({ title, children }) {
  return (
    <Box>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Box
          sx={{
            background: 'linear-gradient(180deg, rgba(22,47,106,1) 0%, rgba(82,121,223,1) 100%)',

            py: { xs: 4, sm: 8, md: 15 },
            px: { xs: 3, sm: 6, md: 10 },
            position: 'relative',
          }}
        >
          <Container maxWidth="xl">
            <Grid container>
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8, xl: 6 }}>
                <Typography
                  variant="h1"
                  sx={{
                    color: 'white',
                    fontWeight: 800,
                    fontFamily: "'Noto Sans', sans-serif",
                    lineHeight: 1.4,
                    px: 2,
                    pb: 10,
                  }}
                >
                  {title}
                </Typography>
              </Grid>
            </Grid>
          </Container>
        </Box>

        <Container maxWidth="xl">
          <Paper
            elevation={0}
            sx={{
              borderRadius: '10px',
              mt: { xs: -8, sm: -10, md: -15 },
              py: 2,
              boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
              position: 'sticky',
            }}
          >
            <Box mt={10}>{children}</Box>
          </Paper>
        </Container>
      </LocalizationProvider>
    </Box>
  );
}
