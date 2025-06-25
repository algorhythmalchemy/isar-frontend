'use client';
import React from 'react';
import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import InfoIcon from '@mui/icons-material/Info';

const SelectDropdown = (props) => {
  const {
    options,
    infotext,
    onChange,
    onBlur,
    label,
    value,
    variant,
    name,
    error,
    helperText,
    id,
    required,
    disabled,
    fullWidth,
    placeholder,
  } = props;
  return (
    <TextField
      autoComplete="off"
      id={`select-input-${id}`}
      select
      name={name}
      label={label}
      variant={variant}
      fullWidth={fullWidth}
      value={value || ''}
      onChange={onChange}
      onBlur={onBlur}
      slotProps={{
        input: {
          endAdornment: infotext ? (
            <Box mr={3}>
              <Tooltip title={infotext}>
                <InfoIcon color="inherit" />
              </Tooltip>
            </Box>
          ) : null,
        },
      }}
      placeholder={placeholder}
      helperText={helperText || error || null}
      error={error ? true : false}
      required={required || false}
      disabled={disabled || false}
      {...props}
    >
      <MenuItem value="" disabled>
        {placeholder}
      </MenuItem>

      {options?.map((option, i) => (
        <MenuItem
          title={option.label}
          key={`${name}-${option.value}-${i}`}
          value={option.value}
          placeholder={placeholder}
          sx={{
            px: 2.5, // horizontal padding
            py: 1.2, // vertical padding
            mx: 1.2, // add horizontal space (left-right)
            borderRadius: '10px',
            marginBottom: i !== options.length - 1 ? '4px' : 0,
            marginTop: i !== options.length - 1 ? '4px' : 0,
            position: 'relative',
            backgroundColor: value === option.value ? '#3366FF' : 'transparent',
            color: value === option.value ? '#fff' : '#000',
            '&:hover': {
              backgroundColor: value === option.value ? '#3355dd' : '#f5f5f5',
            },
            '&::after': {
              content: i !== options.length - 1 ? '""' : 'none',
              position: 'absolute',
              left: '16px', // aligns with text
              bottom: '-2px',
              width: 'calc(100% - 32px)', // divider width inside padding
              height: '1px',
              backgroundColor: '#e0e0e0',
            },
            '&.Mui-selected': {
              backgroundColor: '#3366FF',
              borderRadius: '10px',
              color: '#fff',
              '&:hover': {
                backgroundColor: '#3355dd',
              },
            },
          }}
        >
          {option.label}
        </MenuItem>
      ))}
    </TextField>
  );
};

export default SelectDropdown;
