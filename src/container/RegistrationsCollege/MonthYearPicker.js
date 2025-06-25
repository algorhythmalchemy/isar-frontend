import React from 'react';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TextField } from '@mui/material';

const MonthYearPicker = ({
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  helperText,
  minDate,
  maxDate,
}) => {
  return (
    <DatePicker
      views={['year', 'month']}
      format="MM/YYYY"
      label={label}
      value={value}
      onChange={(val) => onChange(name, val)}
      onBlur={onBlur}
      minDate={minDate}
      maxDate={maxDate}
      slotProps={{
        textField: {
          name,
          fullWidth: true,
          placeholder: label,
          error: !!error,
          helperText: helperText,
          sx: {
            '& .MuiOutlinedInput-root': {
              height: '44px',
              borderRadius: '12px',
              paddingRight: '8px',
            },
            '& .MuiInputBase-input': {
              padding: '10px 14px',
            },
            '& .MuiSvgIcon-root': {
              color: '#162f6a',
            },
          },
        },
      }}
    />
  );
};

export default MonthYearPicker;
