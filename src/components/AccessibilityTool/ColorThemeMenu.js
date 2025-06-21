import React, { useState } from 'react';
import { IconButton, Menu, MenuItem, Box, Button } from '@mui/material';
import PaletteIcon from '@mui/icons-material/Palette';

import burgundyTheme from '@/styles/burgundyTheme';
import blueTheme from '@/styles/blueTheme';
import greenTheme from '@/styles/greenTheme';
import chromeYellowTheme from '@/styles/chromeYellowTheme';
import cinnamonRedTheme from '@/styles/cinnamonRedTheme';
import purpleTheme from '@/styles/purpleTheme';
import { useDispatch } from 'react-redux';
import { setThemeValues } from '@/store/uiHelperSlice';

const themes = {
  burgundy: burgundyTheme,
  blue: blueTheme,
  green: greenTheme,
  chromeYellow: chromeYellowTheme,
  cinnamonRed: cinnamonRedTheme,
  purple: purpleTheme,
};

export default function ColorThemeMenu() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedTheme, setSelectedTheme] = useState('burgundy');
  const open = Boolean(anchorEl);
  const dispatch = useDispatch();
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleThemeChange = (themeName) => {
    let selected;
    switch (themeName) {
      case 'burgundy':
        selected = burgundyTheme;
        break;
      case 'blue':
        selected = blueTheme;
        break;
      case 'green':
        selected = greenTheme;
        break;
      case 'chromeYellow':
        selected = chromeYellowTheme;
        break;
      case 'cinnamonRed':
        selected = cinnamonRedTheme;
        break;
      case 'purple':
        selected = purpleTheme;
        break;
      default:
        selected = burgundyTheme;
    }
    setSelectedTheme(themeName);
    dispatch(setThemeValues(selected));
    handleClose();
  };

  return (
    <>
      <IconButton
        size="small"
        onClick={handleClick}
        aria-controls={open ? 'theme-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        color="inherit"
      >
        <PaletteIcon />
      </IconButton>

      <Menu
        id="theme-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{ dense: true }}
      >
        <Box sx={{ px: 2, py: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
          {Object.entries(themes).map(([key, theme]) => {
            const { main, dark, light } = theme.palette.primary;
            const isSelected = key === selectedTheme;
            return (
              <MenuItem
                key={key}
                onClick={() => handleThemeChange(key)}
                disableRipple
                sx={{ py: 0.5, px: 1, minHeight: 'auto' }}
              >
                <Box sx={{ display: 'flex', gap: 1 }}>
                  {[main, dark, light].map((color, index) => (
                    <Box
                      key={index}
                      sx={{
                        width: 18,
                        height: 18,
                        borderRadius: '50%',
                        backgroundColor: color,
                        border: isSelected && index === 0 ? '2px solid #000' : '1px solid #ccc',
                      }}
                    />
                  ))}
                </Box>
              </MenuItem>
            );
          })}
        </Box>
      </Menu>
    </>
  );
}
