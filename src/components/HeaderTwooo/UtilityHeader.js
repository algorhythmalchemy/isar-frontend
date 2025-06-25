import TextDecreaseIcon from '@mui/icons-material/TextDecrease';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import TextIncreaseIcon from '@mui/icons-material/TextIncrease';
import { AppBar, Box, Divider, IconButton, TextField, Toolbar, Typography } from '@mui/material';
import React from 'react';

const UtilityHeader = () => {
  // Indian flag logo component
  const IndianFlagLogo = () => (
    <Box sx={{ width: 36, height: 36, position: 'relative', mr: 2 }}>
      <svg
        width="36"
        height="26"
        viewBox="0 0 36 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top orange/saffron stripe */}
        <rect width="36" height="9" fill="#FF9933" />
        {/* Middle white stripe */}
        <rect y="9" width="36" height="9" fill="#FFFFFF" />
        {/* Bottom green stripe */}
        <rect y="18" width="36" height="9" fill="#138808" />
        {/* Ashoka Chakra (blue wheel) */}
        <circle cx="18" cy="13.5" r="4.5" fill="#000080" />
        <circle cx="18" cy="13.5" r="3.5" stroke="#FFFFFF" strokeWidth="1" fill="none" />
        {/* 24 spokes of the wheel */}
        {[...Array(24)].map((_, i) => (
          <line
            key={i}
            x1="18"
            y1="13.5"
            x2={18 + 4.5 * Math.cos((i * 15 * Math.PI) / 180)}
            y2={13.5 + 4.5 * Math.sin((i * 15 * Math.PI) / 180)}
            stroke="#FFFFFF"
            strokeWidth="0.5"
          />
        ))}
      </svg>
    </Box>
  );

  return (
    <AppBar
      position="static"
      sx={{
        bgcolor: '#162f6a',
        height: '63px',
        boxShadow: 0,
      }}
    >
      <Toolbar sx={{ minHeight: '63px !important', px: { xs: 2, md: 15 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
          <IndianFlagLogo />
          <Typography
            variant="body1"
            sx={{
              color: 'white',
              fontSize: '15px',
              fontFamily: "'Noto Sans', Helvetica, Arial, sans-serif",
            }}
          >
            Government of India
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton size="small" sx={{ color: 'white' }}>
            <TextDecreaseIcon fontSize="small" />
          </IconButton>

          <IconButton
            size="small"
            sx={{
              mx: 1,
              bgcolor: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '4px',
              color: 'white',
              '&:hover': {
                bgcolor: 'rgba(255, 255, 255, 0.2)',
              },
            }}
          >
            <TextField autoComplete="off" sIcon fontSize="small" />
          </IconButton>

          <IconButton size="small" sx={{ color: 'white' }}>
            <TextIncreaseIcon fontSize="small" />
          </IconButton>
        </Box>

        <Divider
          orientation="vertical"
          flexItem
          sx={{ mx: 2, bgcolor: 'rgba(255, 255, 255, 0.5)' }}
        />

        {/* Additional elements could be added here based on the full design */}
      </Toolbar>
    </AppBar>
  );
};

export default UtilityHeader;
