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
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import MuiFileUploadComponent from '@/components/FileUpload/MuiFileUploadComponent';
import FeildShower from './FeildShower';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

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

  // Section 3
  section3: Yup.string().required('Section 3 status is required'),
  section3ProofFile: Yup.mixed()
    .nullable()
    .test(
      'required-file-section3-if-yes',
      'PDF file is required when duplicate section 2(f) is "yes"',
      function (value) {
        return this.parent.section3 === 'yes' ? !!value : true;
      },
    ),
  section3ProofDate: Yup.string()
    .nullable()
    .test(
      'required-if-Date-section3-yes',
      'Date is required when duplicate section 2(f) is "yes"',
      function (value) {
        return this.parent.section3 === 'yes' ? !!value?.trim() : true;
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
          .test('is-number', 'Must be a number', (value) => /^\d+$/.test(value || '')),
      }),
    )
    .min(1, 'At least one programme is required'),

  // Disciplines (Dynamic array)
  disciplines: Yup.array()
    .of(
      Yup.object().shape({
        degree: Yup.string().required('Degree is required'),
        department: Yup.string().required('Department is required'),
        specialization: Yup.string().required('Specialization is required'),
        sraRecognition: Yup.string().required('SRA Recognition is required'),
      }),
    )
    .min(1, 'At least one discipline is required'),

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

      section3: '',
      section3ProofFile: null,
      section3ProofDate: null,

      ministryAuthority: '',
      ministryAuthorityProofFile: null,

      programmes: [{ level: '', numberOfProgrammes: '' }],

      disciplines: [{ degree: '', department: '', specialization: '', sraRecognition: '' }],

      headName: '',
      designation: '',
      registeredMobile: '9876543210', // example prefilled value
      alternateMobile: '',
      registeredEmail: 'example@domain.com', // example prefilled value
      alternateEmail: '',
    },
    validationSchema: AcademicInformationValidationSchema,
    onSubmit: (values) => {
      console.log('Form Values:', values);
    },
  });

  const { values, handleChange, handleBlur, touched, errors, setFieldValue } = formik;
  const requiredFields = [
    'numberOfDepartments',
    'hasRegionalCentre',
    'section2f',
    'section12B',
    'section3',
    'ministryAuthority',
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

  const programmeFields = [
    'programmes[0].level',
    'programmes[0].numberOfProgrammes',
    'programmes[0].disciplines[0].degree',
    'programmes[0].disciplines[0].department',
    'programmes[0].disciplines[0].specialization',
    'programmes[0].disciplines[0].sraRecognition',
  ];

  const isProgrammeAnswered = programmeFields.some((fieldPath) => {
    const value = getNestedValue(formik.values, fieldPath);
    return value !== null && value !== '';
  });

  const total = requiredFields.length + 1; // +1 for the programme group

  const answered =
    requiredFields.reduce((count, fieldPath) => {
      const value = getNestedValue(formik.values, fieldPath);
      return count + (value !== null && value !== '' ? 1 : 0);
    }, 0) + (isProgrammeAnswered ? 1 : 0);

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
  const handleAddProgramme = () => {
    const updated = [...formik.values.programmes, { level: '', numberOfProgrammes: '' }];
    formik.setFieldValue('programmes', updated);
  };

  const handleRemoveProgramme = (index) => {
    const updated = [...formik.values.programmes];
    updated.splice(index, 1);
    formik.setFieldValue('programmes', updated);
  };

  const handleProgrammeChange = (index, field, value) => {
    const updated = [...formik.values.programmes];
    updated[index][field] = value;
    formik.setFieldValue('programmes', updated);
  };

  // Discipline handlers
  const handleAddDiscipline = () => {
    const updated = [
      ...formik.values.disciplines,
      { degree: '', department: '', specialization: '', sraRecognition: '' },
    ];
    formik.setFieldValue('disciplines', updated);
  };

  const handleRemoveDiscipline = (index) => {
    const updated = [...formik.values.disciplines];
    updated.splice(index, 1);
    formik.setFieldValue('disciplines', updated);
  };

  const handleDisciplineChange = (index, field, value) => {
    const updated = [...formik.values.disciplines];
    updated[index][field] = value;
    formik.setFieldValue('disciplines', updated);
  };

  return (
    <Box>
      <FeildShower title="4. Academic Information" answered={answered} total={total} />
      <Grid container spacing={2} px={4}>
        <Grid size={12}>
          {/* Number of Departments */}
          <FormControl
            fullWidth
            sx={{ mb: 2 }}
            error={Boolean(formik.errors.numberOfDepartments && formik.touched.numberOfDepartments)}
          >
            <Typography variant="h6">Number of Departments</Typography>
            <RadioGroup
              row
              name="numberOfDepartments"
              value={formik.values.numberOfDepartments}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            >
              <FormControlLabel value=">10" control={<Radio />} label=">10" />
              <FormControlLabel value="<10" control={<Radio />} label="<10" />
            </RadioGroup>
            <FormHelperText>
              {formik.touched.numberOfDepartments && formik.errors.numberOfDepartments}
            </FormHelperText>
          </FormControl>
        </Grid>
        <Grid size={12}>
          {/* Regional Centre Presence */}
          <FormControl
            fullWidth
            sx={{ mb: 2 }}
            error={Boolean(formik.errors.hasRegionalCentre && formik.touched.hasRegionalCentre)}
          >
            <FormLabel>
              Does the University have a duly recognized Regional Centre/offshore/off
              campus/multiple campus/PG Center?
            </FormLabel>
            <RadioGroup
              row
              name="hasRegionalCentre"
              value={formik.values.hasRegionalCentre}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            >
              <FormControlLabel value="yes" control={<Radio />} label="Yes" />
              <FormControlLabel value="no" control={<Radio />} label="No" />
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
                      sx={{ mb: 2 }}
                    />
                  </Grid>{' '}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    {/* 2. Upload UGC/MoE Approval Letter */}
                    <MuiFileUploadComponent
                      name="regionalCentreApprovalLetter"
                      acceptedFileTypes=".pdf"
                      onFileSelect={(file) => setFieldValue('regionalCentreApprovalLetter', file)}
                      onUpload={handleUpload}
                      maxFileSizeMB={0.2}
                      fullWidth
                      fError={
                        touched.regionalCentreApprovalLetter && errors.regionalCentreApprovalLetter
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
                      sx={{ mb: 2 }}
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
                      error={touched.regionalCentreAddress && Boolean(errors.regionalCentreAddress)}
                      helperText={touched.regionalCentreAddress && errors.regionalCentreAddress}
                      multiline
                      sx={{ mb: 2 }}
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
            <FormLabel>{'Section 2(f) of the UGC Act'}</FormLabel>
            <RadioGroup
              row
              name={`section2f`}
              value={formik.values.section2f}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            >
              <FormControlLabel value="yes" control={<Radio />} label="Yes" />
              <FormControlLabel value="no" control={<Radio />} label="No" />
              <FormControlLabel value="na" control={<Radio />} label="Not Applicable" />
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
            <FormLabel>{'Section 12(B) of the UGC Act'}</FormLabel>
            <RadioGroup
              row
              name="section12B"
              value={formik.values.section12B}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            >
              <FormControlLabel value="yes" control={<Radio />} label="Yes" />
              <FormControlLabel value="no" control={<Radio />} label="No" />
              <FormControlLabel value="na" control={<Radio />} label="Not Applicable" />
            </RadioGroup>
            <FormHelperText>{formik.touched.section12B && formik.errors.section12B}</FormHelperText>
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
                    fError={formik.touched.section12BProofFile && formik.errors.section12BProofFile}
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
            error={Boolean(formik.errors.section3 && formik.touched.section3)}
          >
            <FormLabel>{'Section 3 of the UGC Act'}</FormLabel>
            <RadioGroup
              row
              name="section3"
              value={formik.values.section3}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            >
              <FormControlLabel value="yes" control={<Radio />} label="Yes" />
              <FormControlLabel value="no" control={<Radio />} label="No" />
              <FormControlLabel value="na" control={<Radio />} label="Not Applicable" />
            </RadioGroup>
            <FormHelperText>{formik.touched.section3 && formik.errors.section3}</FormHelperText>
          </FormControl>

          <Box>
            {formik.values.section3 === 'yes' && (
              <Grid container spacing={2}>
                <Grid>
                  <MuiFileUploadComponent
                    name="section3ProofFile"
                    acceptedFileTypes=".pdf"
                    onFileSelect={(file) => formik.setFieldValue('section3ProofFile', file)}
                    onUpload={handleUpload}
                    maxFileSizeMB={0.2}
                    fullWidth
                    fError={formik.touched.section3ProofFile && formik.errors.section3ProofFile}
                    onBlur={formik.handleBlur}
                    initialFileName="Upload Section 3 Documents"
                  />

                  <DatePicker
                    label="Date of Section 3"
                    name="section3ProofDate"
                    value={formik.values.section3ProofDate}
                    onChange={(value) => {
                      const field = `section3ProofDate`;
                      formik.setFieldValue(field, value);
                      formik.setFieldTouched(field, true, true);
                    }}
                    slotProps={{
                      textField: {
                        helperText: `${formik.errors.section3ProofDate || ' '}`,
                        error: `${formik.touched.section3ProofDate}`,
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
            <FormLabel>
              Is the University directly under the purview of the parent Ministry/Authority?
            </FormLabel>
            <RadioGroup
              row
              name="ministryAuthority"
              value={formik.values.ministryAuthority}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            >
              <FormControlLabel value="yes" control={<Radio />} label="Yes" />
              <FormControlLabel value="no" control={<Radio />} label="No" />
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
          <Typography variant="h6" gutterBottom>
            Programme Details
          </Typography>
          <Typography variant="subtitle1">List of programmes offered</Typography>
        </Grid>
        <Grid size={12}>
          <Box>
            {formik.values.programmes.map((prog, index) => (
              <Grid container spacing={2} key={`prog-${index}`} alignItems="center" sx={{ mb: 1 }}>
                <Grid size={5}>
                  <TextField
                    autoComplete="off"
                    name={`programmes[${index}].level`}
                    label="Level"
                    value={prog.level}
                    onChange={(e) => handleProgrammeChange(index, 'level', e.target.value)}
                    onBlur={formik.handleBlur}
                    error={
                      Boolean(formik.errors.programmes?.[index]?.level) &&
                      Boolean(formik.touched.programmes?.[index]?.level)
                    }
                    helperText={
                      formik.touched.programmes?.[index]?.level &&
                      formik.errors.programmes?.[index]?.level
                    }
                    fullWidth
                  />
                </Grid>
                <Grid size={5}>
                  <TextField
                    autoComplete="off"
                    name={`programmes[${index}].numberOfProgrammes`}
                    label="No. of Programmes"
                    value={prog.numberOfProgrammes}
                    onChange={(e) =>
                      handleProgrammeChange(index, 'numberOfProgrammes', e.target.value)
                    }
                    onBlur={formik.handleBlur}
                    error={
                      Boolean(formik.errors.programmes?.[index]?.numberOfProgrammes) &&
                      Boolean(formik.touched.programmes?.[index]?.numberOfProgrammes)
                    }
                    helperText={
                      formik.touched.programmes?.[index]?.numberOfProgrammes &&
                      formik.errors.programmes?.[index]?.numberOfProgrammes
                    }
                    fullWidth
                  />
                </Grid>
                <Grid size={2}>
                  {index === formik.values.programmes.length - 1 && (
                    <>
                      <IconButton onClick={handleAddProgramme}>
                        <AddIcon />
                      </IconButton>
                      {index !== 0 && (
                        <IconButton onClick={() => handleRemoveProgramme(index)}>
                          <RemoveIcon />
                        </IconButton>
                      )}
                    </>
                  )}
                </Grid>
              </Grid>
            ))}
          </Box>
        </Grid>

        <Grid size={12}>
          {/* Discipline Section */}
          <Typography variant="subtitle1" mt={4}>
            List of programmes offered under specific discipline
          </Typography>
        </Grid>
        <Grid size={12}>
          <Box>
            {formik.values.disciplines.map((d, index) => (
              <Grid container spacing={2} key={`disc-${index}`} alignItems="center" sx={{ mb: 1 }}>
                {['degree', 'department', 'specialization', 'sraRecognition'].map((field, i) => (
                  <Grid size={i === 3 ? 2 : 3} key={field}>
                    <TextField
                      autoComplete="off"
                      name={`disciplines[${index}].${field}`}
                      label={field.replace(/([A-Z])/g, ' $1')}
                      value={d[field]}
                      onChange={(e) => handleDisciplineChange(index, field, e.target.value)}
                      onBlur={formik.handleBlur}
                      error={
                        Boolean(formik.errors.disciplines?.[index]?.[field]) &&
                        Boolean(formik.touched.disciplines?.[index]?.[field])
                      }
                      helperText={
                        formik.touched.disciplines?.[index]?.[field] &&
                        formik.errors.disciplines?.[index]?.[field]
                      }
                      fullWidth
                    />
                  </Grid>
                ))}
                <Grid size={1}>
                  {index === formik.values.disciplines.length - 1 && (
                    <>
                      <IconButton onClick={handleAddDiscipline}>
                        <AddIcon />
                      </IconButton>
                      {index !== 0 && (
                        <IconButton onClick={() => handleRemoveDiscipline(index)}>
                          <RemoveIcon />
                        </IconButton>
                      )}
                    </>
                  )}
                </Grid>
              </Grid>
            ))}
          </Box>
        </Grid>

        <Grid size={12}>
          {/* Communication Details */}
          <Typography variant="h6" mt={4} gutterBottom>
            Communication Details
          </Typography>
        </Grid>
        {[
          { name: 'headName', label: 'Name of the Head of the Institution' },
          { name: 'designation', label: 'Designation' },
          { name: 'registeredMobile', label: 'Registered Mobile Number', disabled: true },
          { name: 'alternateMobile', label: 'Alternate Number' },
          { name: 'registeredEmail', label: 'Registered Official Email', disabled: true },
          { name: 'alternateEmail', label: 'Alternate Email' },
        ].map(({ name, label, disabled = false }) => (
          <Grid size={6} key={name}>
            <TextField
              autoComplete="off"
              fullWidth
              name={name}
              label={label}
              value={formik.values[name]}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={Boolean(formik.touched[name] && formik.errors[name])}
              helperText={formik.touched[name] && formik.errors[name]}
              disabled={disabled}
            />
          </Grid>
        ))}
        <Grid size={12}>
          {/* Actions */}
          <Box mt={4} display="flex" justifyContent="flex-end" alignItems={'center'}>
            <Button variant="outlined" sx={{ mr: 1 }} onClick={handleBack}>
              Back
            </Button>
            <Button variant="contained" onClick={formik.handleSubmit} sx={{ ml: 1 }}>
              Save & Next
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AcademicInformation;
