import React from 'react';
import { Field, useField } from 'formik';
import {
  TextField,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  FormGroup,
  Typography,
  Box,
  Button
} from '@mui/material';

// Helper component for Material UI TextField binding with Formik
const FormikTextField = ({ name, label, ...props }) => {
  const [field, meta] = useField(name);
  return (
    <TextField
      {...field}
      {...props}
      label={label}
      error={meta.touched && Boolean(meta.error)}
      helperText={meta.touched && meta.error}
      fullWidth
      margin="normal"
      variant="outlined"
    />
  );
};

// Helper component for Yes/No (Radio Group)
const FormikRadioGroup = ({ name, label, options }) => {
  const [field, meta] = useField(name);
  return (
    <FormControl component="fieldset" margin="normal" error={meta.touched && Boolean(meta.error)}>
      <FormLabel component="legend">{label}</FormLabel>
      <RadioGroup {...field} row>
        {options.map((opt) => (
          <FormControlLabel key={opt} value={opt} control={<Radio />} label={opt} />
        ))}
      </RadioGroup>
      {meta.touched && meta.error && (
        <Typography color="error" variant="caption">{meta.error}</Typography>
      )}
    </FormControl>
  );
};

// Helper component for Multi-Select (Checkbox Group)
const FormikCheckboxGroup = ({ name, label, options }) => {
  const [field, meta, helpers] = useField(name);
  const { setValue } = helpers;
  const { value } = field;

  const handleChange = (event) => {
    const isChecked = event.target.checked;
    const itemValue = event.target.value;
    
    let newValue = Array.isArray(value) ? [...value] : [];
    if (isChecked) {
      newValue.push(itemValue);
    } else {
      newValue = newValue.filter(v => v !== itemValue);
    }
    setValue(newValue);
  };

  return (
    <FormControl component="fieldset" margin="normal" error={meta.touched && Boolean(meta.error)}>
      <FormLabel component="legend">{label}</FormLabel>
      <FormGroup row>
        {options.map((opt) => (
          <FormControlLabel
            key={opt}
            control={
              <Checkbox 
                checked={Array.isArray(value) && value.includes(opt)}
                onChange={handleChange}
                value={opt}
              />
            }
            label={opt}
          />
        ))}
      </FormGroup>
      {meta.touched && meta.error && (
        <Typography color="error" variant="caption">{meta.error}</Typography>
      )}
    </FormControl>
  );
};

export const DynamicQuestionItem = ({ item }) => {
  const name = item.itemCode || item.itemId;

  const renderInput = () => {
    switch (item.questionType) {
      case 'TEXT':
        return <FormikTextField name={name} placeholder="Enter your response" />;
      case 'TEXT_AREA':
        return <FormikTextField name={name} placeholder="Enter your detailed response" multiline rows={4} />;
      case 'NUMERIC':
      case 'PERCENTAGE':
      case 'RATIO':
        return <FormikTextField name={name} type="number" placeholder="0" />;
      case 'YES_NO':
        return <FormikRadioGroup name={name} options={['Yes', 'No']} />;
      case 'MULTI_SELECT':
      case 'CHECKBOX':
        return <FormikCheckboxGroup name={name} options={item.options || []} />;
      case 'FILE_UPLOAD':
        return (
          <Box mt={2} mb={2}>
            <Button variant="outlined" component="label">
              Upload File
              <input type="file" hidden />
            </Button>
            <Typography variant="caption" display="block" color="textSecondary" mt={1}>
              Required Formats: {item.uploadRequirements?.map(req => req.allowedFormats?.join(', ')).join(' | ')}
            </Typography>
          </Box>
        );
      case 'LIKERT_SCALE':
        return <FormikRadioGroup name={name} options={['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree']} />;
      default:
        return <Typography color="textSecondary">Unsupported input type: {item.questionType}</Typography>;
    }
  };

  return (
    <Box sx={{ mb: 4, p: 3, border: '1px solid #e0e0e0', borderRadius: 2, backgroundColor: '#fafafa' }}>
      <Typography variant="subtitle1" fontWeight="bold">
        {item.itemCode && `${item.itemCode}. `}{item.questionText}
      </Typography>
      {item.instructions && (
        <Typography variant="body2" color="textSecondary" gutterBottom sx={{ mt: 1 }}>
          {item.instructions}
        </Typography>
      )}
      {item.maxMarks != null && (
        <Typography variant="caption" color="primary" sx={{ display: 'block', mt: 1 }}>
          Max Marks: {item.maxMarks}
        </Typography>
      )}
      
      <Box mt={2}>
        {renderInput()}
      </Box>

      {/* Render sub-items if present (Composite questions) */}
      {item.subItems && item.subItems.length > 0 && (
        <Box mt={3} pl={3} borderLeft="3px solid #1976d2">
          {item.subItems.map((subItem, idx) => (
            <DynamicQuestionItem key={idx} item={{
               ...subItem, 
               itemCode: subItem.subMetricNumber || `${item.itemCode}.${idx+1}` 
            }} />
          ))}
        </Box>
      )}
    </Box>
  );
};

export default DynamicQuestionItem;
