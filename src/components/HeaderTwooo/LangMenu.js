import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { LANGUAGE_KEY_SESSION } from '@/utils/langHelper';
import i18next from 'i18next';

export default function LangMenu({ language, setLanguage }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSelect = (value) => {
    setLanguage(value);
    sessionStorage.setItem(LANGUAGE_KEY_SESSION, value);
    i18next.changeLanguage(value);
  };

  const langauges = [
    {
      label: 'English',
      value: 'en',
    },
    { label: 'Hindi', value: 'hi' },
  ];
  return (
    <div>
      <Button
        id="basic-button-lang"
        aria-controls={open ? 'basic-menu-lang' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
        color="inherit"
        variant="text"
        size="small"
      >
        {language}
      </Button>
      <Menu
        id="basic-menu-lang"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            'aria-labelledby': 'basic-button-lang',
          },
        }}
      >
        {langauges?.map((ele, idx) => {
          return (
            <MenuItem
              onClick={() => {
                handleSelect(ele.value);
                handleClose();
              }}
              key={`${idx}-${ele}`}
            >
              {ele.label}
            </MenuItem>
          );
        })}
      </Menu>
    </div>
  );
}
