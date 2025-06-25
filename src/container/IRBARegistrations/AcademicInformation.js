// AcademicInformation.js (Part 1: Imports and Logic)

import React, { useState } from 'react';
import {
  Box,
  Button,
  Grid,
  IconButton,
  TextField,
  Typography,
  Radio,
  RadioGroup,
  FormControl,
  FormLabel,
  FormControlLabel,
  FormHelperText,
  Container,
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import MuiFileUploadComponent from '@/components/FileUpload/MuiFileUploadComponent';
import FeildShower from './FeildShower';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { buttonStyle, textField } from './TextFieldStyle';
import { green, grey } from '@mui/material/colors';

const FILE_REQUIRED_TEST = (msg = 'Proof is required') =>
  Yup.mixed().test('file-required', msg, function (value) {
    const parent = this.parent;
    return parent && parent.radio === 'yes' ? !!value : true;
  });

const AcademicInformationValidationSchema = Yup.object({
  numberOfDepartments: Yup.string().required('Please select number of departments'),

  hasRegionalCentre: Yup.string().required('Please select an option'),
  regionalCentreInstituteName: Yup.string().test(
    'required-if-yes',
    'Institute name is required',
    function (value) {
      return this.parent.hasRegionalCentre === 'yes' ? !!value?.trim() : true;
    },
  ),
  regionalCentreApprovalLetter: Yup.mixed()
    .nullable()
    .test(
      'required-file-if-yes',
      'PDF file is required when Regional Centre is "yes"',
      function (value) {
        return this.parent.hasRegionalCentre === 'yes' ? !!value : true;
      },
    ),
  regionalCentreState: Yup.string().test(
    'required-if-yes',
    'State/Country Name is required',
    function (value) {
      return this.parent.hasRegionalCentre === 'yes' ? !!value?.trim() : true;
    },
  ),
  regionalCentreAddress: Yup.string().test(
    'required-if-yes',
    'Address is required',
    function (value) {
      return this.parent.hasRegionalCentre === 'yes' ? !!value?.trim() : true;
    },
  ),

  // Section 2(f)
  section2f: Yup.string().required('Section 2(f) of the UGC Act Required'),
  section2fProofFile: Yup.mixed()
    .nullable()
    .test(
      'required-file-section2f-if-yes',
      'PDF file is required when section 2(f) is "yes"',
      function (value) {
        return this.parent.section2f === 'yes' ? !!value : true;
      },
    ),
  section2fProofDate: Yup.string()
    .nullable()
    .test(
      'required-if-Date-section2f-yes',
      'Date is required when section 2(f) is "yes"',
      function (value) {
        return this.parent.section2f === 'yes' ? !!value?.trim() : true;
      },
    ),

  // Section 12(B)
  section12B: Yup.string().required('Section 12(B) of the UGC Act Required'),
  section12BProofFile: Yup.mixed()
    .nullable()
    .test(
      'required-file-section12B-if-yes',
      'PDF file is required when section 12(B) is "yes"',
      function (value) {
        return this.parent.section12B === 'yes' ? !!value : true;
      },
    ),
  section12BProofDate: Yup.string()
    .nullable()
    .test(
      'required-if-Date-section12B-yes',
      'Date is required when section 12(B) is "yes"',
      function (value) {
        return this.parent.section12B === 'yes' ? !!value?.trim() : true;
      },
    ),

  // Section 2(f) Duplicate
  section2fDuplicate: Yup.string().required('Duplicate Section 2(f) status is required'),
  section2fDuplicateProofFile: Yup.mixed()
    .nullable()
    .test(
      'required-file-section2fDuplicate-if-yes',
      'PDF file is required when duplicate section 2(f) is "yes"',
      function (value) {
        return this.parent.section2fDuplicate === 'yes' ? !!value : true;
      },
    ),
  section2fDuplicateProofDate: Yup.string()
    .nullable()
    .test(
      'required-if-Date-section2fDuplicate-yes',
      'Date is required when duplicate section 2(f) is "yes"',
      function (value) {
        return this.parent.section2fDuplicate === 'yes' ? !!value?.trim() : true;
      },
    ),

  ministryAuthority: Yup.string().required('Purview of the parent  Ministry/Authority Required'),
  ministryAuthorityProofFile: Yup.mixed()
    .nullable()
    .test(
      'required-file-ministryAuthority-if-yes',
      'PDF file is required when Purview of the parent  Ministry/Authority is "yes"',
      function (value) {
        return this.parent.ministryAuthority === 'yes' ? !!value : true;
      },
    ),

  // Programme Details (Dynamic array)
  programmes: Yup.array()
    .of(
      Yup.object().shape({
        level: Yup.string().required('Level is required'),
        numberOfProgrammes: Yup.string()
          .required('No. of programmes is required')
          .matches(/^\d+$/, 'Must be a number'),
        disciplines: Yup.array().of(
          Yup.object().shape({
            degree: Yup.string().required('Degree is required'),
            department: Yup.string().required('Department is required'),
            specialization: Yup.string().required('Specialization is required'),
            sraRecognition: Yup.string().required('SRA Recognition is required'),
          }),
        ),
      }),
    )
    .min(1, 'At least one programme is required'),

  // Communication Section
  headName: Yup.string().required('Name is required'),
  designation: Yup.string().required('Designation is required'),
  registeredMobile: Yup.string()
    .required('Mobile number is required')
    .test('valid-mobile', 'Enter a valid mobile number', (value) => /^\d{10}$/.test(value || '')),

  alternateMobile: Yup.string()
    .nullable()
    .test('valid-alt', 'Alternate mobile must be 10 digits', function (value) {
      if (!value) return true; // allow empty
      return /^\d{10}$/.test(value);
    }),

  registeredEmail: Yup.string().required('Email is required').email('Must be a valid email'),

  alternateEmail: Yup.string()
    .nullable()
    .test('valid-email', 'Must be a valid email', function (value) {
      if (!value) return true;
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }),
});

const AcademicInformation = ({ handleNext, handleBack }) => {
  const formik = useFormik({
    initialValues: {
      numberOfDepartments: '',

      hasRegionalCentre: '',
      regionalCentreInstituteName: '',
      regionalCentreApprovalLetter: null,
      regionalCentreState: '',
      regionalCentreAddress: '',

      section2f: '',
      section2fProofFile: null,
      section2fProofDate: null,

      section12B: '',
      section12BProofFile: null,
      section12BProofDate: null,

      section2fDuplicate: '',
      section2fDuplicateProofFile: null,
      section2fDuplicateProofDate: null,

      ministryAuthority: '',
      ministryAuthorityProofFile: null,

      programmes: [
        {
          level: '',
          numberOfProgrammes: '',
          disciplines: [],
        },
      ],

      headName: '',
      designation: '',
      registeredMobile: '9876543210', // example prefilled value
      alternateMobile: '',
      registeredEmail: 'example@domain.com', // example prefilled value
      alternateEmail: '',
    },
    // validationSchema: AcademicInformationValidationSchema,
    onSubmit: (values) => {
      console.log('Form Values:', values);
      handleNext();
    },
  });

  const { values, handleChange, handleBlur, touched, errors, setFieldValue } = formik;
  const requiredFields = [
    'numberOfDepartments',
    'hasRegionalCentre',
    'section2f',
    'section12B',
    'section2fDuplicate',
    'ministryAuthority',
    'programmes[0].level',
    'programmes[0].numberOfProgrammes',
    'disciplines[0].degree',
    'disciplines[0].department',
    'disciplines[0].specialization',
    'disciplines[0].sraRecognition',
    'headName',
    'designation',
  ];

  const getNestedValue = (obj, path) => {
    return path
      .split(/[\.\[\]]/)
      .filter(Boolean)
      .reduce((acc, part) => {
        return acc && acc[part] !== undefined ? acc[part] : '';
      }, obj);
  };

  const total = requiredFields.length;

  const answered = requiredFields.reduce((count, fieldPath) => {
    const value = getNestedValue(formik.values, fieldPath);
    return count + (value !== null && value !== '' ? 1 : 0);
  }, 0);

  const handleFileSelect = (file, error) => {
    if (error) {
      console.log('File selection error:', error);
    } else {
      console.log('Selected file:', file);
    }
  };

  const handleUpload = async (file) => {
    console.log('Uploading file:', file);
    await new Promise((res) => setTimeout(res, 2000));
    if (file.name.endsWith('.pdf')) {
      return { successMessage: 'Text file uploaded!' };
    }
    return { error: 'Only .pdf files allowed.' };
  };

  // Programme handlers
  const handleProgrammeChange = (index, field, value) => {
    const updated = [...formik.values.programmes];
    updated[index][field] = value;

    // ✅ This logic was added/updated to ensure disciplines are appended properly
    if (field === 'numberOfProgrammes' && /^\d+$/.test(value)) {
      const num = parseInt(value, 10);
      const currentDisciplines = updated[index].disciplines || [];
      const newDisciplines = [...currentDisciplines];

      if (currentDisciplines.length < num) {
        for (let i = currentDisciplines.length; i < num; i++) {
          newDisciplines.push({
            degree: '',
            department: '',
            specialization: '',
            sraRecognition: '',
          });
        }
      } else {
        newDisciplines.length = num; // ✂️ Truncate extra items
      }

      updated[index].disciplines = newDisciplines;
    }

    formik.setFieldValue('programmes', updated);
  };

  const handleDisciplineChange = (programmeIndex, disciplineIndex, field, value) => {
    const updated = [...formik.values.programmes];
    updated[programmeIndex].disciplines[disciplineIndex][field] = value;
    formik.setFieldValue('programmes', updated);
  };

  const handleAddProgramme = () => {
    const updated = [...formik.values.programmes];
    updated.push({ level: '', numberOfProgrammes: '', disciplines: [] });
    formik.setFieldValue('programmes', updated);
  };

  const handleRemoveProgramme = (index) => {
    const updated = [...formik.values.programmes];
    updated.splice(index, 1);
    formik.setFieldValue('programmes', updated);
  };

  return (
    <Box>
      <FeildShower title="4. Academic Information" answered={answered} total={total} />
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap">
              <Typography variant="h6" sx={{ mr: 2 }}>
                Number of Departments
              </Typography>

              <FormControl
                error={Boolean(
                  formik.errors.numberOfDepartments && formik.touched.numberOfDepartments,
                )}
              >
                <RadioGroup
                  row
                  name="numberOfDepartments"
                  value={formik.values.numberOfDepartments}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  sx={{ ml: 2, color: 'grey' }}
                >
                  <FormControlLabel
                    value=">10"
                    control={<Radio sx={{ color: 'grey' }} />}
                    label=">10"
                  />
                  <FormControlLabel
                    value="<10"
                    control={<Radio sx={{ color: 'grey' }} />}
                    label="<10"
                  />
                </RadioGroup>
                <FormHelperText>
                  {formik.touched.numberOfDepartments && formik.errors.numberOfDepartments}
                </FormHelperText>
              </FormControl>
            </Box>
          </Grid>

          <Grid size={12}>
            {/* Regional Centre Presence */}
            <FormControl
              fullWidth
              sx={{ mb: 2 }}
              error={Boolean(formik.errors.hasRegionalCentre && formik.touched.hasRegionalCentre)}
            >
              <Typography variant="h6">
                Does the University have a duly recognized Regional Centre/offshore/off
                campus/multiple campus/PG Center?
              </Typography>
              <RadioGroup
                row
                name="hasRegionalCentre"
                value={formik.values.hasRegionalCentre}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                sx={{ mt: 2, color: 'grey' }}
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
              <FormHelperText>
                {formik.touched.hasRegionalCentre && formik.errors.hasRegionalCentre}
              </FormHelperText>
            </FormControl>
            <Box px={0.5}>
              <Grid container spacing={2} px={0.5}>
                {/* Conditional Fields */}
                {values.hasRegionalCentre === 'yes' && (
                  <>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      {/* 1. Institute Name */}
                      <TextField
                        autoComplete="off"
                        fullWidth
                        label="Institute Name"
                        name="regionalCentreInstituteName"
                        value={values.regionalCentreInstituteName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.regionalCentreInstituteName &&
                          Boolean(errors.regionalCentreInstituteName)
                        }
                        helperText={
                          touched.regionalCentreInstituteName && errors.regionalCentreInstituteName
                        }
                        sx={textField}
                      />
                    </Grid>{' '}
                    <Grid size={{ xs: 12, sm: 6 }} mt={1}>
                      {/* 2. Upload UGC/MoE Approval Letter */}
                      <MuiFileUploadComponent
                        name="regionalCentreApprovalLetter"
                        acceptedFileTypes=".pdf"
                        onFileSelect={(file) => setFieldValue('regionalCentreApprovalLetter', file)}
                        onUpload={handleUpload}
                        maxFileSizeMB={0.2}
                        fullWidth
                        fError={
                          touched.regionalCentreApprovalLetter &&
                          errors.regionalCentreApprovalLetter
                        }
                        onBlur={handleBlur}
                        initialFileName="Upload UGC/MoE Approval Letter"
                      />
                    </Grid>{' '}
                    <Grid size={{ xs: 12, sm: 6 }}>
                      {/* 3. State/Country Name */}
                      <TextField
                        autoComplete="off"
                        fullWidth
                        label="State / Country Name"
                        name="regionalCentreState"
                        value={values.regionalCentreState}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.regionalCentreState && Boolean(errors.regionalCentreState)}
                        helperText={touched.regionalCentreState && errors.regionalCentreState}
                        // sx={{ mb: 2 }}
                        sx={textField}
                      />
                    </Grid>{' '}
                    <Grid size={{ xs: 12, sm: 6 }}>
                      {/* 4. Address (Multiline) */}
                      <TextField
                        autoComplete="off"
                        fullWidth
                        label="Address"
                        name="regionalCentreAddress"
                        value={values.regionalCentreAddress}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.regionalCentreAddress && Boolean(errors.regionalCentreAddress)
                        }
                        helperText={touched.regionalCentreAddress && errors.regionalCentreAddress}
                        multiline
                        // sx={{ mb: 2 }}
                        sx={textField}
                      />
                    </Grid>
                  </>
                )}
              </Grid>
            </Box>
          </Grid>
          <Grid size={12}>
            {/* Recognition Details */}
            <Typography variant="h6" gutterBottom>
              Recognition Details
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <FormControl
              fullWidth
              sx={{ mb: 2 }}
              error={Boolean(formik.errors.section2f && formik.touched.section2f)}
            >
              <Typography variant="h6">{'Section 2(f) of the UGC Act'}</Typography>
              <RadioGroup
                row
                name={`section2f`}
                value={formik.values.section2f}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                sx={{ mt: 2, color: 'grey' }}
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
                <FormControlLabel
                  value="na"
                  control={<Radio sx={{ color: 'grey' }} />}
                  label="Not Applicable"
                />
              </RadioGroup>
              <FormHelperText>{formik.touched.section2f && formik.errors.section2f}</FormHelperText>
            </FormControl>
            <Box>
              {formik.values.section2f === 'yes' && (
                <Grid container spacing={2}>
                  <Grid>
                    <MuiFileUploadComponent
                      name="section2fProofFile"
                      acceptedFileTypes=".pdf"
                      onFileSelect={(file) => setFieldValue('section2fProofFile', file)}
                      onUpload={handleUpload}
                      maxFileSizeMB={0.2}
                      fullWidth
                      fError={touched.section2fProofFile && errors.section2fProofFile}
                      onBlur={handleBlur}
                      initialFileName="Upload Section 2(f) Documets"
                    />

                    <DatePicker
                      label="Date of Section 2(f)"
                      name="section2fProofDate"
                      value={values.section2fProofDate}
                      onChange={(value) => {
                        const field = `section2fProofDate`;
                        formik.setFieldValue(field, value);
                        formik.setFieldTouched(field, true, true); // mark as touched
                      }}
                      slotProps={{
                        textField: {
                          helperText: `${formik.errors.section2fProofDate || ' '}`,
                          error: `${formik.touched.section2fProofDate}`,
                          onBlur: formik.handleBlur,
                        },
                      }}
                    />
                  </Grid>
                </Grid>
              )}
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <FormControl
              fullWidth
              sx={{ mb: 2 }}
              error={Boolean(formik.errors.section12B && formik.touched.section12B)}
            >
              <Typography variant="h6">{'Section 12(B) of the UGC Act'}</Typography>
              <RadioGroup
                row
                name="section12B"
                value={formik.values.section12B}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                sx={{ mt: 2, color: 'grey' }}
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
                <FormControlLabel
                  value="na"
                  control={<Radio sx={{ color: 'grey' }} />}
                  label="Not Applicable"
                />
              </RadioGroup>
              <FormHelperText>
                {formik.touched.section12B && formik.errors.section12B}
              </FormHelperText>
            </FormControl>

            <Box>
              {formik.values.section12B === 'yes' && (
                <Grid container spacing={2}>
                  <Grid>
                    <MuiFileUploadComponent
                      name="section12BProofFile"
                      acceptedFileTypes=".pdf"
                      onFileSelect={(file) => formik.setFieldValue('section12BProofFile', file)}
                      onUpload={handleUpload}
                      maxFileSizeMB={0.2}
                      fullWidth
                      fError={
                        formik.touched.section12BProofFile && formik.errors.section12BProofFile
                      }
                      onBlur={formik.handleBlur}
                      initialFileName="Upload Section 12(B) Documents"
                    />

                    <DatePicker
                      label="Date of Section 12(B)"
                      name="section12BProofDate"
                      value={formik.values.section12BProofDate}
                      onChange={(value) => {
                        const field = `section12BProofDate`;
                        formik.setFieldValue(field, value);
                        formik.setFieldTouched(field, true, true);
                      }}
                      slotProps={{
                        textField: {
                          helperText: `${formik.errors.section12BProofDate || ' '}`,
                          error: `${formik.touched.section12BProofDate}`,
                          onBlur: formik.handleBlur,
                        },
                      }}
                    />
                  </Grid>
                </Grid>
              )}
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <FormControl
              fullWidth
              sx={{ mb: 2 }}
              error={Boolean(formik.errors.section2fDuplicate && formik.touched.section2fDuplicate)}
            >
              <Typography variant="h6">{'Section 3 of the UGC Act'}</Typography>
              <RadioGroup
                row
                name="section2fDuplicate"
                value={formik.values.section2fDuplicate}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                sx={{ mt: 2, color: 'grey' }}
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
                <FormControlLabel
                  value="na"
                  control={<Radio sx={{ color: 'grey' }} />}
                  label="Not Applicable"
                />
              </RadioGroup>
              <FormHelperText>
                {formik.touched.section2fDuplicate && formik.errors.section2fDuplicate}
              </FormHelperText>
            </FormControl>

            <Box>
              {formik.values.section2fDuplicate === 'yes' && (
                <Grid container spacing={2}>
                  <Grid>
                    <MuiFileUploadComponent
                      name="section2fDuplicateProofFile"
                      acceptedFileTypes=".pdf"
                      onFileSelect={(file) =>
                        formik.setFieldValue('section2fDuplicateProofFile', file)
                      }
                      onUpload={handleUpload}
                      maxFileSizeMB={0.2}
                      fullWidth
                      fError={
                        formik.touched.section2fDuplicateProofFile &&
                        formik.errors.section2fDuplicateProofFile
                      }
                      onBlur={formik.handleBlur}
                      initialFileName="Upload Duplicate Section 2(f) Documents"
                    />

                    <DatePicker
                      label="Date of Duplicate Section 2(f)"
                      name="section2fDuplicateProofDate"
                      value={formik.values.section2fDuplicateProofDate}
                      onChange={(value) => {
                        const field = `section2fDuplicateProofDate`;
                        formik.setFieldValue(field, value);
                        formik.setFieldTouched(field, true, true);
                      }}
                      slotProps={{
                        textField: {
                          helperText: `${formik.errors.section2fDuplicateProofDate || ' '}`,
                          error: `${formik.touched.section2fDuplicateProofDate}`,
                          onBlur: formik.handleBlur,
                        },
                      }}
                    />
                  </Grid>
                </Grid>
              )}
            </Box>
          </Grid>

          <Grid size={12}>
            {/* Ministry Authority */}
            <FormControl
              fullWidth
              sx={{ mb: 2 }}
              error={Boolean(formik.errors.ministryAuthority && formik.touched.ministryAuthority)}
            >
              <Typography variant="h6">
                Is the University directly under the purview of the parent Ministry/Authority?
              </Typography>
              <RadioGroup
                row
                name="ministryAuthority"
                value={formik.values.ministryAuthority}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                sx={{ mt: 2, color: 'grey' }}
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
              <FormHelperText>
                {formik.touched.ministryAuthority && formik.errors.ministryAuthority}
              </FormHelperText>
            </FormControl>
            {formik.values.ministryAuthority === 'yes' && (
              <Box>
                <MuiFileUploadComponent
                  name="ministryAuthorityProofFile"
                  acceptedFileTypes=".pdf"
                  onFileSelect={(file) => setFieldValue('ministryAuthorityProofFile', file)}
                  onUpload={handleUpload}
                  maxFileSizeMB={0.2}
                  fullWidth
                  fError={touched.ministryAuthorityProofFile && errors.ministryAuthorityProofFile}
                  onBlur={handleBlur}
                  initialFileName="Upload Proof of Establishment"
                />
              </Box>
            )}
          </Grid>
          {/* Programme Section */}
          <Grid size={12}>
            <Typography variant="h6">Programme Details</Typography>
          </Grid>
          <Grid size={12}>
            <Box sx={{ p: 1 }}>
              <Typography variant="subtitle1">List of programmes offered</Typography>

              {formik.values.programmes.map((prog, pIndex) => (
                <Box key={`programme-${pIndex}`} mb={4} p={2} border={0.5} borderRadius={2} mt={1}>
                  <Typography variant="subtitle1">Programme {pIndex + 1}</Typography>

                  <Grid container spacing={2} alignItems="center">
                    <Grid size={5}>
                      <Typography variant="subtitle1">Level</Typography>
                      <TextField
                        autoComplete="off"
                        fullWidth
                        // label="Level"
                        name={`programmes[${pIndex}].level`}
                        value={prog.level}
                        onChange={(e) => handleProgrammeChange(pIndex, 'level', e.target.value)}
                        onBlur={formik.handleBlur}
                        error={
                          Boolean(formik.errors.programmes?.[pIndex]?.level) &&
                          Boolean(formik.touched.programmes?.[pIndex]?.level)
                        }
                        helperText={
                          formik.touched.programmes?.[pIndex]?.level &&
                          formik.errors.programmes?.[pIndex]?.level
                        }
                        sx={textField}
                      />
                    </Grid>

                    <Grid size={5}>
                      <Typography variant="subtitle1">No. of Programmes</Typography>
                      <TextField
                        autoComplete="off"
                        fullWidth
                        // label="No. of Programmes"
                        name={`programmes[${pIndex}].numberOfProgrammes`}
                        value={prog.numberOfProgrammes}
                        onChange={(e) =>
                          handleProgrammeChange(pIndex, 'numberOfProgrammes', e.target.value)
                        }
                        onBlur={formik.handleBlur}
                        error={
                          Boolean(formik.errors.programmes?.[pIndex]?.numberOfProgrammes) &&
                          Boolean(formik.touched.programmes?.[pIndex]?.numberOfProgrammes)
                        }
                        helperText={
                          formik.touched.programmes?.[pIndex]?.numberOfProgrammes &&
                          formik.errors.programmes?.[pIndex]?.numberOfProgrammes
                        }
                        sx={textField}
                      />
                    </Grid>

                    <Grid size={2} mt={4}>
                      {pIndex === formik.values.programmes.length - 1 && (
                        <>
                          <IconButton
                            onClick={handleAddProgramme}
                            sx={{
                              backgroundColor: (theme) => theme.palette.primary.light,
                              color: '#fff',
                            }}
                          >
                            <AddIcon />
                          </IconButton>
                          {pIndex !== 0 && (
                            <IconButton
                              onClick={() => handleRemoveProgramme(pIndex)}
                              sx={{ ml: 1 }}
                            >
                              <RemoveIcon />
                            </IconButton>
                          )}
                        </>
                      )}
                    </Grid>

                    {/* Discipline Section */}
                    <Grid size={12}>
                      <Typography variant="subtitle1" mt={2}>
                        List of programmes offered under specific discipline
                      </Typography>
                    </Grid>
                    <Grid size={12}>
                      <Box>
                        {' '}
                        {prog.disciplines.map((d, dIndex) => (
                          <Grid container spacing={2} key={`disc-${pIndex}-${dIndex}`}>
                            {['degree', 'department', 'specialization', 'sraRecognition'].map(
                              (field, i) => (
                                <Grid size={3} key={field}>
                                  <Typography variant="subtitle1" textTransform={'capitalize'}>
                                    {field}
                                  </Typography>
                                  <TextField
                                    autoComplete="off"
                                    fullWidth
                                    // label={field.replace(/([A-Z])/g, ' $1')}
                                    name={`programmes[${pIndex}].disciplines[${dIndex}].${field}`}
                                    value={d[field]}
                                    onChange={(e) =>
                                      handleDisciplineChange(pIndex, dIndex, field, e.target.value)
                                    }
                                    onBlur={formik.handleBlur}
                                    error={
                                      Boolean(
                                        formik.errors.programmes?.[pIndex]?.disciplines?.[dIndex]?.[
                                          field
                                        ],
                                      ) &&
                                      Boolean(
                                        formik.touched.programmes?.[pIndex]?.disciplines?.[
                                          dIndex
                                        ]?.[field],
                                      )
                                    }
                                    helperText={
                                      formik.touched.programmes?.[pIndex]?.disciplines?.[dIndex]?.[
                                        field
                                      ] &&
                                      formik.errors.programmes?.[pIndex]?.disciplines?.[dIndex]?.[
                                        field
                                      ]
                                    }
                                    sx={textField}
                                  />
                                </Grid>
                              ),
                            )}
                          </Grid>
                        ))}
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              ))}
            </Box>
          </Grid>
          <Grid size={12}>
            {/* Communication Details */}
            <Typography variant="h6">Communication Details</Typography>
          </Grid>
          {[
            {
              name: 'headName',
              label: 'Name of the Head of the Institution',
              plcaholder: 'Institution Head Name',
            },
            { name: 'designation', label: 'Designation' },
            {
              name: 'registeredMobile',
              label: 'Registered Mobile Number',
              disabled: true,
              plcaholder: 'Enter your mobile number',
            },
            {
              name: 'alternateMobile',
              label: 'Alternate Number(Optinal)',
              plcaholder: 'Enter your mobile number',
            },
            {
              name: 'registeredEmail',
              label: 'Registered Official e-mail',
              disabled: true,
            },
            { name: 'alternateEmail', label: 'Alternate e-mail(Optinal)' },
          ].map(({ name, label, disabled = false }) => (
            <Grid size={6} key={name}>
              <Typography variant="h6">{label}</Typography>

              <TextField
                autoComplete="off"
                fullWidth
                name={name}
                // label={label}
                value={formik.values[name]}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={Boolean(formik.touched[name] && formik.errors[name])}
                helperText={formik.touched[name] && formik.errors[name]}
                disabled={disabled}
                sx={textField}
              />
            </Grid>
          ))}
          <Grid size={12}>
            {/* Actions */}
            <Box mt={4} gap={4} display="flex" justifyContent="flex-end" alignItems={'center'}>
              <Button variant="outlined" sx={buttonStyle} onClick={handleBack}>
                Back
              </Button>
              <Button variant="contained" onClick={formik.handleSubmit} sx={buttonStyle}>
                Save & Next
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default AcademicInformation;
