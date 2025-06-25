import React from 'react';
import { Box, Grid, Typography, Link, Divider, Container, useTheme } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { grey } from '@mui/material/colors';

// Replace with your actual logo
const logoUrl = '/logo/naac.png';

const NAACFooter = () => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        backgroundColor: theme?.palette.primary.dark,
        color: theme.palette.primary.contrastText,
      }}
    >
      <Container maxWidth={'md'} sx={{ mt: 2, p: 2 }}>
        <Grid container spacing={4} justifyContent="center">
          {/* Logo Section */}
          <Grid size={{ xs: 12, md: 3 }} sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box
              component="img"
              src={logoUrl}
              alt="NAAC Logo"
              sx={{
                width: 140,
                height: 140,
                borderRadius: 3,
                backgroundColor: '#f5f5f5',
                p: 2,
              }}
            />
          </Grid>

          {/* About Us */}
          <Grid size={{ xs: 12, md: 2 }}>
            <Typography variant="subtitle1" gutterBottom>
              About Us
            </Typography>
            <Typography variant="body2">
              <Link href="#" color="inherit" underline="hover">
                About the Portal
              </Link>
            </Typography>
            <Typography variant="body2">
              <Link href="#" color="inherit" underline="hover">
                Vision & Mission
              </Link>
            </Typography>
          </Grid>

          {/* Support */}
          <Grid size={{ xs: 12, md: 2 }}>
            <Typography variant="subtitle1" gutterBottom>
              Support
            </Typography>
            <Typography variant="body2">
              <Link href="#" color="inherit" underline="hover">
                Contact Us
              </Link>
            </Typography>
            <Typography variant="body2">
              <Link href="#" color="inherit" underline="hover">
                Grievances
              </Link>
            </Typography>
            <Typography variant="body2">
              <Link href="#" color="inherit" underline="hover">
                View
              </Link>
            </Typography>
            <Typography variant="body2">
              <Link href="#" color="inherit" underline="hover">
                Help
              </Link>
            </Typography>
          </Grid>

          {/* Social */}
          <Grid size={{ xs: 12, md: 2 }}>
            <Typography variant="subtitle1" gutterBottom>
              Social
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Link href="#" color="inherit">
                <FacebookIcon />
              </Link>
              <Link href="#" color="inherit">
                <InstagramIcon />
              </Link>
              <Link href="#" color="inherit">
                <TwitterIcon />
              </Link>
              <Link href="#" color="inherit">
                <YouTubeIcon />
              </Link>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ backgroundColor: theme?.palette.primary.dark, my: 4 }} />

        <Typography variant="body2" align="center" sx={{ color: grey[500] }}>
          © {new Date().getFullYear()} NAAC | All Rights Reserved
        </Typography>
      </Container>
    </Box>
  );
};

export default NAACFooter;
