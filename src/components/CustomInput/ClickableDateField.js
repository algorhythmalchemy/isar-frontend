import React, { useRef } from 'react';
import { TextField, Box, InputAdornment, Divider } from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

const ClickableDateField = ({
  label = 'Date',
  value,
  onChange,
  placeholder = '',
  sx = {},
  boxSx = {},
  ...textFieldProps
}) => {
  const inputRef = useRef();

  const handleWrapperClick = () => {
    if (inputRef.current?.showPicker) {
      inputRef.current.showPicker();
    } else {
      inputRef.current?.focus();
    }
  };

  return (
    <Box sx={{ cursor: 'pointer', ...boxSx }} onClick={handleWrapperClick}>
      <TextField
        autoComplete="off"
        fullWidth
        type="date"
        label={label}
        value={value}
        onChange={onChange}
        inputRef={inputRef}
        helperText=" "
        placeholder={placeholder}
        slotProps={{
          inputLabel: {
            shrink: true,
          },
          input: {
            endAdornment: (
              <InputAdornment position="end">
                |
                <CalendarTodayIcon color="primary" />
              </InputAdornment>
            ),
          },
        }}
        sx={{
          '& input::-webkit-calendar-picker-indicator': {
            opacity: 0,
            cursor: 'pointer',
            padding: '0px',
            margin: '0px',
            // border: 'none',
          },
          cursor: 'pointer',
          //   boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
          borderRadius: '12px',
          //   border: 'none',
          ...sx,
        }}
        {...textFieldProps}
      />
    </Box>
  );
};

export default ClickableDateField;
