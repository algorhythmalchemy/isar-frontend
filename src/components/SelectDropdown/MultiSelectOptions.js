import React from "react";

import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import Chip from "@mui/material/Chip";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import Input from "@mui/material/Input";
import InputLabel from "@mui/material/InputLabel";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Typography from "@mui/material/Typography";

import { useTheme } from "@mui/material/styles";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

function getStyles(name, selectedValues, theme) {
  if (selectedValues) {
    return {
      fontWeight:
        selectedValues?.indexOf(name) === -1
          ? theme.typography.fontWeightRegular
          : theme.typography.fontWeightMedium,
    };
  } else {
    return { fontWeight: theme.typography.fontWeightMedium };
  }
}

const MultiSelectOptions = (props) => {
  const {
    error,
    errorMessage,
    handleChange,
    handleBlur,
    onChange,
    onBlur,
    label,
    name,
    options,
    placeholder,
    required,
    selectedValues,
    showCheckboxes,
    showChips,
    id,
  } = props;
  const theme = useTheme();

  return (
    <FormControl fullWidth variant="standard" error={error} size="small">
      <InputLabel htmlFor={`${id}-new`} shrink>
        {label}
        {required && (
          <span style={{ color: theme.palette.error.main, marginLeft: 4 }}>
            *
          </span>
        )}
      </InputLabel>
      <Select
        id={`${id}-new`}
        name={name}
        multiple
        displayEmpty
        value={selectedValues}
        onChange={onChange}
        onBlur={onBlur}
        input={
          <Input name={name} label={label} error={error} id={`${id}-new`} />
        }
        renderValue={(selected) => {
          if (selected.length > 0) {
            if (showChips) {
              return (
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                  {selected.map((value) => {
                    const selectedOption = options.find(
                      (option) => option.value === value
                    );

                    return (
                      <Chip
                        key={selectedOption?.label}
                        label={selectedOption?.label}
                        size="small"
                      />
                    );
                  })}
                </Box>
              );
            } else {
              const selectedOptions = options
                .filter((option) => selected.includes(option.value))
                .map((option) => option.label)
                .join(", ");

              return selectedOptions;
            }
          } else if (selected.length === 0) {
            return (
              <Typography variant="body2" color="textSecondary">
                {placeholder}
              </Typography>
            );
          }
        }}
        MenuProps={MenuProps}
        {...props}
      >
        {placeholder && (
          <MenuItem disabled value="">
            <Typography variant="body2" color="textSecondary">
              {placeholder}
            </Typography>
          </MenuItem>
        )}
        {options.map((name) => (
          <MenuItem
            key={name.value}
            value={name.value}
            style={getStyles(name.value, selectedValues, theme)}
          >
            {showCheckboxes && (
              <Checkbox checked={selectedValues.includes(name.value)} />
            )}
            <ListItemText primary={name.label} />
          </MenuItem>
        ))}
      </Select>
      <FormHelperText sx={{ color: theme.palette.error.main }}>
        {errorMessage}
      </FormHelperText>
    </FormControl>
  );
};

export default MultiSelectOptions;

/* how to use multiselect checkbox component
<MultiSelectOptions
  showChips={true}
  showCheckboxes={true}
  id={"domain1"}
  options={domainOptions1}
  label="Domain For First Language"
  name="domain1"
  value={[...formik.values.domain1]}
  selectedValues={[...formik.values.domain1]}
  onChange={formik.handleChange}
  onBlur={formik.handleBlur}
  variant="outlined"
  size="small"
  fullWidth
  required
  error={
    formik.touched.domain1 &&
    Boolean(formik.errors.domain1)
  }
  errorMessage={
    (formik.touched.domain1 && formik.errors.domain1) ||
    " "
  }
  disabled={isReadOnly}
/> 
*/
