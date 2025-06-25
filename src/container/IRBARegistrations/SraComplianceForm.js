import React, { useEffect } from 'react';
import {
  Box,
  Button,
  Grid,
  IconButton,
  Radio,
  RadioGroup,
  FormControlLabel,
  Typography,
  TextField,
  FormControl,
  FormLabel,
  Paper,
  Container,
  Divider,
} from '@mui/material';
import { Add, Delete } from '@mui/icons-material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import FeildShower from './FeildShower';
import HelpOutline from '@mui/icons-material/HelpOutline';
import MuiFileUploadComponent from '@/components/FileUpload/MuiFileUploadComponent';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import HelpTooltip from './HelpToolTip';
import { buttonStyle } from './TextFieldStyle';
const getValidationSchema = ({ isSRA, handleUpload }) =>
  Yup.object({
    isSRA: Yup.string().required('Required'),
    programs: Yup.array().of(
      Yup.object({
        programName: Yup.string().test(
          'program-required',
          'Program name is required',
          function (value) {
            return this.options.context?.isSRA === 'yes' ? !!value?.trim() : true;
          },
        ),
        department: Yup.string().test(
          'department-required',
          'Department is required',
          function (value) {
            return this.options.context?.isSRA === 'yes' ? !!value?.trim() : true;
          },
        ),
        sraFile: Yup.mixed().test(
          'file-required',
          'SRA Recognition file is required',
          function (value) {
            return this.options.context?.isSRA === 'yes' ? !!value : true;
          },
        ),
      }),
    ),
  });

const SraComplianceForm = () => {
  const formik = useFormik({
    initialValues: {
      isSRA: 'no',
      programs: [
        {
          programName: '',
          department: '',
          sraFile: null,
        },
      ],
    },
    validationSchema: getValidationSchema('no'),
    onSubmit: async (values) => {
      const schema = getValidationSchema(values.isSRA);
      try {
        await schema.validate(values, {
          abortEarly: false,
          context: { isSRA: values.isSRA },
        });
        console.log('✅ Submitted values:', values);
      } catch (err) {
        const formattedErrors = err.inner.reduce((acc, curr) => {
          if (curr.path) acc[curr.path] = curr.message;
          return acc;
        }, {});
        formik.setErrors(formattedErrors);
        console.warn('❌ Validation errors:', formattedErrors);
      }
    },
    validateOnChange: false,
    validateOnBlur: false,
  });

  const { values, handleChange, handleSubmit, setFieldValue, errors, touched } = formik;

  // Force schema update on isSRA change
  useEffect(() => {
    const newSchema = getValidationSchema(values.isSRA);
    formik.setFormikState((prev) => ({
      ...prev,
      validationSchema: newSchema,
    }));
  }, [values.isSRA]);
  const requiredFields = ['isSRA'];

  let total = requiredFields.length;
  let answered = requiredFields.reduce(
    (count, field) => count + (values[field] !== null && values[field] !== '' ? 1 : 0),
    0,
  );
  return (
    <Box>
      <FeildShower title="2. SRA Compliance" answered={answered} total={total} />
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          <Grid size={12}>
            <FormControl component="fieldset">
              <Typography variant="h6">Statutory Regulatory Authority (SRA)?</Typography>
              <RadioGroup
                sx={{ mt: 2, color: 'grey' }}
                row
                name="isSRA"
                value={values.isSRA}
                onChange={handleChange}
              >
                <FormControlLabel
                  value="yes"
                  control={<Radio sx={{ color: 'grey' }} />}
                  label="Yes"
                />
                <FormControlLabel
                  value="no"
                  control={<Radio sx={{ color: 'grey' }} />}
                  label="No"
                />
              </RadioGroup>
            </FormControl>

            {values.isSRA === 'yes' && (
              <Box mt={3}>
                {values.programs.map((program, index) => (
                  <Grid container spacing={2} alignItems="center" key={index} sx={{ mb: 2 }}>
                    <Grid item xs={12} md={4} xl={4}>
                      <Typography variant="h6">Name of the Programme</Typography>
                      <TextField
                        autoComplete="off"
                        fullWidth
                        label="Name of the Programme"
                        name={`programs[${index}].programName`}
                        value={program.programName}
                        onChange={handleChange}
                        error={Boolean(errors?.programs?.[index]?.programName)}
                        helperText={errors?.programs?.[index]?.programName}
                        sx={{
                          mt: 1,
                          '& .MuiOutlinedInput-root': {
                            height: '44px', // fixed height
                            width: '350px',
                            borderRadius: '10px',
                            boxShadow: '0px 2px 6px rgba(0,0,0,0.2)',
                            paddingRight: '14px',
                            '& input': {
                              padding: '12px 14px', // center input text
                            },
                          },
                          '& .MuiInputLabel-root': {
                            top: '-4px', // adjust label position when shrunk
                          },
                          '& .MuiInputLabel-shrink': {
                            transform: 'translate(14px, -7px) scale(0.75)', // fix floating label position
                          },
                          '& .MuiOutlinedInput-notchedOutline': {
                            border: 'none', // optional: remove border
                          },
                          '& .MuiInputBase-root': {
                            backgroundColor: '#fff', // optional: for visibility
                          },
                        }}
                      />
                    </Grid>

                    <Grid item xs={12} md={4} xl={4}>
                      <Typography variant="h6">Department</Typography>
                      <TextField
                        autoComplete="off"
                        fullWidth
                        label="Department"
                        name={`programs[${index}].department`}
                        value={program.department}
                        onChange={handleChange}
                        error={Boolean(errors?.programs?.[index]?.department)}
                        helperText={errors?.programs?.[index]?.department}
                        sx={{
                          mt: 1,
                          '& .MuiOutlinedInput-root': {
                            height: '44px', // fixed height
                            width: '350px',
                            borderRadius: '10px',
                            boxShadow: '0px 2px 6px rgba(0,0,0,0.2)',
                            paddingRight: '14px',
                            '& input': {
                              padding: '12px 14px', // center input text
                            },
                          },
                          '& .MuiInputLabel-root': {
                            top: '-4px', // adjust label position when shrunk
                          },
                          '& .MuiInputLabel-shrink': {
                            transform: 'translate(14px, -7px) scale(0.75)', // fix floating label position
                          },
                          '& .MuiOutlinedInput-notchedOutline': {
                            border: 'none', // optional: remove border
                          },
                          '& .MuiInputBase-root': {
                            backgroundColor: '#fff', // optional: for visibility
                          },
                        }}
                      />
                    </Grid>

                    <Grid item xs={12} md={3} xl={4}>
                      <Typography variant="h6">
                        SRA Recognition
                        <HelpTooltip title="(Upload SRA's approval document/s for each programme)" />
                      </Typography>
                      <Button
                        variant="text"
                        component="label"
                        fullWidth
                        endIcon={<CloudUploadIcon />}
                        sx={{
                          mt: 1,
                          height: '44px',
                          width: '200px',
                          borderRadius: '10px',
                          border: '1px solid #A9A9A9',
                        }}
                      >
                        <span style={{ textTransform: 'none', color: 'grey' }}>Choose a file</span>
                        <Divider
                          orientation="vertical"
                          flexItem
                          sx={{
                            ml: 2,
                            width: 2,
                            height: '30px',
                            backgroundColor: '#A9A9A9',
                          }}
                        />
                        <input
                          hidden
                          type="file"
                          onChange={(event) =>
                            setFieldValue(
                              `programs[${index}].sraFile`,
                              event.currentTarget.files[0],
                            )
                          }
                        />
                      </Button>
                      {/* <MuiFileUploadComponent /> */}
                      {errors?.programs?.[index]?.sraFile && (
                        <Typography color="error" variant="caption">
                          {errors.programs[index].sraFile}
                        </Typography>
                      )}
                    </Grid>

                    {index > 0 && (
                      <Grid item xs={12} md={1} xl={1}>
                        <IconButton
                          onClick={() => {
                            const updated = [...values.programs];
                            updated.splice(index, 1);
                            setFieldValue('programs', updated);
                          }}
                        >
                          <Delete />
                        </IconButton>
                      </Grid>
                    )}
                  </Grid>
                ))}

                <Button
                  variant="outlined"
                  startIcon={<Add />}
                  onClick={() =>
                    setFieldValue('programs', [
                      ...values.programs,
                      { programName: '', department: '', sraFile: null },
                    ])
                  }
                >
                  Add Programme
                </Button>
              </Box>
            )}
          </Grid>
          <Grid size={12}>
            <Box display={'flex'} justifyContent={'flex-end'} alignItems={'end'} mb={2}>
              <Button variant="contained" onClick={formik.handleSubmit} sx={buttonStyle}>
                Save
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default SraComplianceForm;
