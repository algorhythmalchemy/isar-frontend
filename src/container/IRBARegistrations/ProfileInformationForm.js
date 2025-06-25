import React, { useEffect, useState } from 'react';
import {
  TextField,
  Grid,
  Button,
  RadioGroup,
  FormControlLabel,
  Radio,
  Typography,
  FormLabel,
  FormControl,
  IconButton,
  Paper,
  Box,
  useTheme,
  Container,
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import FeildShower from './FeildShower';
import SelectDropdown from '@/components/SelectDropdown';
import { DatePicker } from '@mui/x-date-pickers';
import { Add, Close } from '@mui/icons-material';
import MuiFileUploadComponent from '@/components/FileUpload/MuiFileUploadComponent';
import { universityTypes } from './Data';
import HelpOutline from '@mui/icons-material/HelpOutline';

import {
  fetchAllStates,
  fetchDistrictByStateId,
  getSpecialStatus,
  getUniversityDropdown,
  getUniversityGenderType,
  getUniversityManagementTypes,
  getUniversityProgramTypes,
} from '@/lib/axiosApiServices';
import { buttonStyle, styeleTextDropdwon, textField } from './TextFieldStyle';
import HelpTooltip from './HelpToolTip';

const ProfileInformationForm = ({ handleNext, handleBack, handleUpload }) => {
  const theme = useTheme();
  const [UniversityActoptions, setUniversityActOptions] = useState([]);
  const [specialStatus, setSpecialStatus] = useState([]);
  const [UniversityManagementoptions, setUniversityManagementoptions] = useState([]);
  const [genderTypeforUniversity, setGenderTypeforUniversity] = useState([]);
  const [programTypesforUniversity, setProgramTypesforUniversity] = useState([]);
  const [sateOp, setSateOp] = useState([]);
  const [districtOp, setDistrictOp] = useState([]);

  const formik = useFormik({
    initialValues: {
      universityName: '',
      aisheId: 'AUTO123456', // disabled field
      aisheCertificate: null,
      natureOfUniversityAct: '',
      specialStatus: '',
      natureByManagement: '',
      genderSpecific: '',
      previouslyAccredited: '',
      previouslyAccreditedYes: [],
      minorityStatus: '',
      minorityStatusYes: null,
      typeOfUniversity: '',
      specificType: '',
      maleStudents: '',
      femaleStudents: '',
      transgenderStudents: '',
      totalStudents: '', // calculated
      addressLine1: '',
      addressLine2: '',
      state: '',
      district: '',
      city: '',
      pincode: '',
      location: '',
      website: '',
    },
    validationSchema: Yup.object({
      universityName: Yup.string().required('Required'),
      aisheCertificate: Yup.mixed().required('Required'),
      natureOfUniversityAct: Yup.string().required('Required'),
      specialStatus: Yup.string().required('Required'),
      natureByManagement: Yup.string().required('Required'),
      genderSpecific: Yup.string().required('Required'),
      previouslyAccredited: Yup.string().required('Required'),
      // if yes
      previouslyAccreditedYes: Yup.array().of(
        Yup.object().shape({
          cycle: Yup.string().required('Cycle is required'),
          grade: Yup.string().required('Grade is required'),
          cgpa: Yup.string().required('CGPA is required'),
          declarationDate: Yup.date().required('Declaration date is required'),
        }),
      ),

      minorityStatus: Yup.string().required('Required'),
      minorityStatusYes: Yup.mixed()
        .nullable() // 👈 This allows null values
        .test(
          'required-if-minorityStatus-yes',
          'Required when Minority Status is "yes". Supported documents must be uploaded in PDF format.',
          function (value) {
            const { minorityStatus } = this.parent;

            if (minorityStatus === 'yes') {
              const isEmpty =
                value === null ||
                value === undefined ||
                value === '' ||
                (Array.isArray(value) && value.length === 0);
              return !isEmpty;
            }

            return true; // Valid if minorityStatus is not 'yes'
          },
        ),

      typeOfUniversity: Yup.string().required('Required'),
      specificType: Yup.string().required('Required'),
      maleStudents: Yup.number().required().min(0),
      femaleStudents: Yup.number().required().min(0),
      transgenderStudents: Yup.number().required().min(0),
      addressLine1: Yup.string().required('Required'),
      state: Yup.string().required('Required'),
      district: Yup.string().required('Required'),
      city: Yup.string().required('Required'),
      pincode: Yup.string()
        .required('Required')
        .matches(/^\d{6}$/, 'Invalid pincode'),
      location: Yup.string().required('Required'),
      website: Yup.string().url('Invalid URL').required('Required'),
    }),
    onSubmit: (values) => {
      alert(JSON.stringify(values, null, 2));
      handleNext();
    },
  });

  const { values, handleChange, setFieldValue, handleSubmit, errors, touched } = formik;

  // No conditional logic needed for now, but you can add based on radio/button selections
  const requiredFields = [
    'universityName',
    'aisheCertificate',
    'natureOfUniversityAct',
    'specialStatus',
    'natureByManagement',
    'genderSpecific',
    'previouslyAccredited',
    'minorityStatus',
    'typeOfUniversity',
    'specificType',
    'maleStudents',
    'femaleStudents',
    'transgenderStudents',
    'addressLine1',
    'state',
    'district',
    'city',
    'pincode',
    'location',
    'website',
  ];

  let total = requiredFields.length;
  let answered = requiredFields.reduce(
    (count, field) => count + (values[field] !== null && values[field] !== '' ? 1 : 0),
    0,
  );
  const handleAdd = () => {
    const updated = [
      ...formik.values.previouslyAccreditedYes,
      {
        cycle: '',
        grade: '',
        cgpa: '',
        declarationDate: null,
      },
    ];
    formik.setFieldValue('previouslyAccreditedYes', updated);
  };

  const handleRemove = (index) => {
    const updated = [...formik.values.previouslyAccreditedYes];
    updated.splice(index, 1);
    formik.setFieldValue('previouslyAccreditedYes', updated);
  };

  const handleFileSelectAisheCertificate = (file, error) => {
    if (error) {
      console.log('File selection error:', error);
    } else {
      console.log('Selected file:', file);
    }
  };

  const handleUploadAisheCertificate = async (file) => {
    console.log('Uploading file:', file);
    await new Promise((res) => setTimeout(res, 2000)); // simulate async
    if (file.name.endsWith('.pdf')) {
      return { successMessage: 'Text file uploaded!' };
    }
    return { error: 'Only .pdf files allowed.' };
  };

  const handleFileSelectMinorityStatus = (file, error) => {
    if (error) {
      console.log('File selection error:', error);
    } else {
      console.log('Selected file:', file);
    }
  };

  const handleUploadMinorityStatus = async (file) => {
    console.log('Uploading file:', file);
    await new Promise((res) => setTimeout(res, 2000)); // simulate async
    if (file.name.endsWith('.pdf')) {
      return { successMessage: 'Text file uploaded!' };
    }
    return { error: 'Only .pdf files allowed.' };
  };

  const getSateOptions = () => {
    fetchAllStates()
      .then((res) => {
        console.log('res', res);
        if (res?.data && res?.data?.length > 0) {
          const newData = res?.data?.map((ele) => {
            return {
              ...ele,
              label: ele?.stateName,
              value: ele?.stateId,
            };
          });
          setSateOp(newData);
        }
      })
      .catch((err) => {
        console.log(':Errror fetchAllStates', err);
      })
      .finally(() => {});
  };

  const getDistrictOptions = (stateId) => {
    fetchDistrictByStateId(stateId)
      .then((res) => {
        if (res && res?.length > 0) {
          const newData = res?.map((ele) => {
            return {
              ...ele,
              label: ele?.districtName,
              value: ele?.districtId,
            };
          });
          setDistrictOp(newData);
        }
      })
      .catch((err) => {
        console.log(':Errror fetchAllStates', err);
      })
      .finally(() => {});
  };

  const handleChangeState = (e) => {
    const { name, value } = e.target;
    if (value) {
      setFieldValue('state', value);
      getDistrictOptions(value);
    }
  };

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [
          universityActRes,
          specialStatusRes,
          managementTypesRes,
          genderTypeRes,
          ProgramTypes,
        ] = await Promise.all([
          getUniversityDropdown(),
          getSpecialStatus(),
          getUniversityManagementTypes(),
          getUniversityGenderType(),
          getUniversityProgramTypes(),
          fetchAllStates(),
        ]);

        setUniversityActOptions(universityActRes);
        setSpecialStatus(specialStatusRes);
        setUniversityManagementoptions(managementTypesRes);
        setGenderTypeforUniversity(genderTypeRes);
        setProgramTypesforUniversity(ProgramTypes);
      } catch (error) {
        console.error('Error fetching dropdown options:', error);
      }
    };

    fetchOptions();
    getSateOptions();
  }, []);

  // Automatically calculate total
  useEffect(() => {
    const male = Number(values.maleStudents) || 0;
    const female = Number(values.femaleStudents) || 0;
    const trans = Number(values.transgenderStudents) || 0;
    setFieldValue('totalStudents', male + female + trans);
  }, [values.maleStudents, values.femaleStudents, values.transgenderStudents]);
  const handleUploadSuccess = (response, fieldName) => {
    console.log('suceessn response', response?.data?.mediaId);
    if (response?.data?.mediaId) {
      console.log(`Setting ${fieldName} to mediaId:`, response?.data?.mediaId);
      formik.setFieldValue(fieldName, response?.data?.mediaId);
    } else {
      console.log('No mediaId in response:', response);
      formik.setFieldValue(fieldName, '');
    }
  };
  useEffect(() => {
    if (
      formik.values.previouslyAccredited === 'yes' &&
      formik.values.previouslyAccreditedYes.length === 0
    ) {
      formik.setFieldValue('previouslyAccreditedYes', [
        {
          cycle: '',
          grade: '',
          cgpa: '',
          declarationDate: null,
        },
      ]);
    }

    if (formik.values.previouslyAccredited === 'no') {
      formik.setFieldValue('previouslyAccreditedYes', []);
    }
  }, [formik.values.previouslyAccredited]);

  return (
    <Box>
      <FeildShower title="3. Profile Information" answered={answered} total={total} />
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          {/* 1 - 7 */}
          <Grid size={12}>
            <Typography variant="h6">
              Name of the University &nbsp;
              <HelpTooltip title="(This is the authorized name under which the institution is recognized and functioning)" />
            </Typography>
            <TextField
              autoComplete="off"
              fullWidth
              label="Name of the University"
              name="universityName"
              value={values.universityName}
              onChange={handleChange}
              error={touched.universityName && Boolean(errors.universityName)}
              helperText={touched.universityName && errors.universityName}
              size="medium"
              sx={textField}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="h6">AISHE ID</Typography>
            <TextField
              autoComplete="off"
              fullWidth
              value={values.aisheId}
              disabled
              error={touched.universityName && Boolean(errors.universityName)}
              helperText={touched.universityName && errors.universityName}
              size="small"
              sx={textField}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }} mt={4.5}>
            <MuiFileUploadComponent
              name={'aisheCertificate'}
              onFileSelect={handleFileSelectAisheCertificate}
              onUpload={async (file) => {
                const response = await handleUpload(file);
                handleUploadSuccess(response, 'aisheCertificate');
                return response;
              }}
              acceptedFileTypes=".pdf"
              maxFileSizeMB={0.2}
              fullWidth
              fError={errors?.aisheCertificate}
              onBlur={formik.handleBlur}
              placeholder={'Upload AISHE certificate'}
            />
            {/* <Button variant="outlined" component="label">
            Upload AISHE Certificate
            <input
              type="file"
              hidden
              onChange={(e) => setFieldValue('aisheCertificate', e.currentTarget.files[0])}
            />
          </Button> */}

            {/* {touched.aisheCertificate && errors.aisheCertificate && (
            <Typography color="error" variant="caption">
              {errors.aisheCertificate}
            </Typography>
          )} */}
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6">Nature of the University (Established as per Act)</Typography>
            <SelectDropdown
              fullWidth
              label={'Select'}
              name={'natureOfUniversityAct'}
              value={values['natureOfUniversityAct']}
              onChange={handleChange}
              error={touched['natureOfUniversityAct'] && Boolean(errors['natureOfUniversityAct'])}
              helperText={touched['natureOfUniversityAct'] && errors['natureOfUniversityAct']}
              options={UniversityActoptions}
              sx={styeleTextDropdwon}
              MenuProps={{
                PaperProps: {
                  sx: {
                    borderRadius: '10px',
                    boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
                    mt: 1,
                    px: 14, // add horizontal padding
                    py: 5, // add vertical padding
                  },
                },
                MenuListProps: {
                  disablePadding: true, // remove default list padding
                },
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6">Special Status</Typography>
            <SelectDropdown
              fullWidth
              label={'Select'}
              name={'specialStatus'}
              value={values['specialStatus']}
              onChange={handleChange}
              error={touched['specialStatus'] && Boolean(errors['specialStatus'])}
              helperText={touched['specialStatus'] && errors['specialStatus']}
              options={specialStatus}
              sx={styeleTextDropdwon}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6" gutterBottom>
              Nature of the University (by Management)
            </Typography>
            <SelectDropdown
              fullWidth
              label={'Select'}
              name={'natureByManagement'}
              value={values['natureByManagement']}
              onChange={handleChange}
              error={touched['natureByManagement'] && Boolean(errors['natureByManagement'])}
              helperText={touched['natureByManagement'] && errors['natureByManagement']}
              options={UniversityManagementoptions}
              sx={styeleTextDropdwon}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6" gutterBottom>
              Specify the University by Gender
            </Typography>
            <SelectDropdown
              fullWidth
              label={'Select'}
              name={'genderSpecific'}
              value={values['genderSpecific']}
              onChange={handleChange}
              error={touched['genderSpecific'] && Boolean(errors['genderSpecific'])}
              helperText={touched['genderSpecific'] && errors['genderSpecific']}
              options={genderTypeforUniversity}
              sx={styeleTextDropdwon}
            />
          </Grid>

          {/* Previously Accredited */}
          <Grid size={12}>
            <FormControl>
              <Typography variant="h6">
                Are you previously accredited or not &nbsp;
                <HelpTooltip title="NAAC Accreditation Status" />
              </Typography>
              <RadioGroup
                row
                name="previouslyAccredited"
                value={values.previouslyAccredited}
                onChange={handleChange}
                sx={{ mt: 2, color: 'grey' }}
              >
                <FormControlLabel
                  value="yes"
                  control={<Radio sx={{ color: 'grey' }} />}
                  label="yes"
                />
                <FormControlLabel
                  value="no"
                  control={<Radio sx={{ color: 'grey' }} />}
                  label="no"
                />
              </RadioGroup>
            </FormControl>

            {formik.values.previouslyAccredited === 'yes' && (
              <>
                {formik.values.previouslyAccreditedYes.map((item, index) => (
                  <Box key={index}>
                    <Grid container spacing={2} alignItems="center">
                      <Grid item xs={12} sm={6} md={3}>
                        <TextField
                          autoComplete="off"
                          label="Cycle"
                          fullWidth
                          name={`previouslyAccreditedYes[${index}].cycle`}
                          value={item.cycle}
                          onChange={formik.handleChange}
                          error={!!formik.errors.previouslyAccreditedYes?.[index]?.cycle}
                          helperText={formik.errors.previouslyAccreditedYes?.[index]?.cycle}
                          sx={textField}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={3}>
                        <TextField
                          autoComplete="off"
                          label="Grade"
                          fullWidth
                          name={`previouslyAccreditedYes[${index}].grade`}
                          value={item.grade}
                          onChange={formik.handleChange}
                          error={!!formik.errors.previouslyAccreditedYes?.[index]?.grade}
                          helperText={formik.errors.previouslyAccreditedYes?.[index]?.grade}
                          sx={textField}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={3}>
                        <TextField
                          autoComplete="off"
                          label="CGPA"
                          fullWidth
                          name={`previouslyAccreditedYes[${index}].cgpa`}
                          value={item.cgpa}
                          onChange={formik.handleChange}
                          error={!!formik.errors.previouslyAccreditedYes?.[index]?.cgpa}
                          helperText={formik.errors.previouslyAccreditedYes?.[index]?.cgpa}
                          sx={textField}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={2}>
                        <DatePicker
                          label="Date of Declaration"
                          name="declarationDate"
                          value={item.declarationDate}
                          onChange={(value) => {
                            const field = `previouslyAccreditedYes[${index}].declarationDate`;
                            formik.setFieldValue(field, value);
                            formik.setFieldTouched(field, true, true); // mark as touched
                          }}
                          slotProps={{
                            textField: {
                              helperText: `${
                                formik.errors.previouslyAccreditedYes?.[index]?.declarationDate ||
                                ' '
                              }`,
                              error: `${formik.touched.previouslyAccreditedYes?.[index]?.declarationDate}`,
                              onblur: formik.handleBlur,
                            },
                          }}
                        />
                      </Grid>
                      {index === formik.values.previouslyAccreditedYes.length - 1 && (
                        <>
                          <Grid item xs={12} sm={1}>
                            <IconButton color="primary" onClick={handleAdd}>
                              <Add />
                            </IconButton>
                          </Grid>
                          {index !== 0 && (
                            <Grid item xs={12} sm={1}>
                              <IconButton onClick={() => handleRemove(index)} color="error">
                                <Close />
                              </IconButton>
                            </Grid>
                          )}
                        </>
                      )}
                    </Grid>
                  </Box>
                ))}
              </>
            )}
          </Grid>

          {/* Minority Status */}
          <Grid size={12}>
            <FormControl>
              <Typography variant="h6">Minority Status of the University</Typography>
              <RadioGroup
                row
                name="minorityStatus"
                value={values.minorityStatus}
                onChange={handleChange}
                sx={{ mt: 2, color: 'grey' }}
              >
                <FormControlLabel
                  value="yes"
                  control={<Radio sx={{ color: 'grey' }} />}
                  label="yes"
                />
                <FormControlLabel
                  value="no"
                  control={<Radio sx={{ color: 'grey' }} />}
                  label="no"
                />
              </RadioGroup>
            </FormControl>
            {values.minorityStatus === 'yes' && (
              <Box>
                <MuiFileUploadComponent
                  name={'minorityStatusYes'}
                  onFileSelect={handleFileSelectMinorityStatus}
                  onUpload={async (file) => {
                    const response = await handleUpload(file);
                    handleUploadSuccess(response, 'minorityStatusYes');
                    return response;
                  }}
                  acceptedFileTypes=".pdf"
                  maxFileSizeMB={0.2}
                  fullWidth
                  fError={errors?.minorityStatusYes}
                  onBlur={formik.handleBlur}
                  placeholder="Upload file"
                />
              </Box>
            )}
          </Grid>

          {/* Type of University */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl>
              <Typography variant="h6">Type of University</Typography>
              <RadioGroup
                row
                name="typeOfUniversity"
                value={values.typeOfUniversity}
                onChange={handleChange}
                sx={{ mt: 2, color: 'grey' }}
              >
                <FormControlLabel
                  value="Affiliating"
                  control={<Radio sx={{ color: 'grey' }} />}
                  label="Affiliating"
                />
                <FormControlLabel
                  value="Unitary"
                  control={<Radio sx={{ color: 'grey' }} />}
                  label="Unitary"
                />
              </RadioGroup>
            </FormControl>
          </Grid>

          {/* Specify Specific Type (Discipline) */}

          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6" gutterBottom>
              Specify Specific Type (Discipline)&nbsp;
              <HelpTooltip title="If the university is offering 50% and above of the programmes in a specific discipline, then it may opt for the specific discipline manual.# All other universities shall apply under general university manual" />
            </Typography>
            <SelectDropdown
              fullWidth
              label="Select"
              name="specificType"
              value={values.specificType}
              onChange={handleChange}
              error={touched.specificType && Boolean(errors.specificType)}
              helperText={touched.specificType && errors.specificType}
              options={programTypesforUniversity}
              sx={styeleTextDropdwon}
            />
          </Grid>

          {/* 12-15 Student counts */}

          <Grid>
            <Typography variant="h6" gutterBottom>
              Number of students on roll by gender
            </Typography>

            <Box display="flex" gap={2} flexWrap="wrap">
              {[
                { label: 'Male', name: 'maleStudents' },
                { label: 'Female', name: 'femaleStudents' },
                { label: 'Transgender', name: 'transgenderStudents' },
                { label: 'Total', name: 'totalStudents', disabled: true },
              ].map(({ label, name, disabled }) => (
                <Grid
                  size={{ xs: 6, sm: 3, md: 3 }}
                  key={name}
                  display="flex"
                  flexDirection="column"
                >
                  <Typography variant="body1" fontWeight={500} mb={0.5}>
                    {label}
                  </Typography>
                  <TextField
                    autoComplete="off"
                    type="number"
                    fullWidth
                    name={name}
                    value={values[name]}
                    onChange={handleChange}
                    disabled={disabled}
                    error={touched[name] && Boolean(errors[name])}
                    helperText={touched[name] && errors[name]}
                    sx={textField}
                  />
                </Grid>
              ))}
            </Box>
          </Grid>
          <Grid size={{ xs: 12 }}></Grid>
          {/* Address Line 1 */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6">Address Line 1</Typography>
            <TextField
              autoComplete="off"
              fullWidth
              label="Address Line 1"
              name="addressLine1"
              value={values.addressLine1}
              onChange={handleChange}
              error={touched.addressLine1 && Boolean(errors.addressLine1)}
              helperText={touched.addressLine1 && errors.addressLine1}
              sx={textField}
            />
          </Grid>

          {/* Address Line 2 */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6">
              Address Line 2 <span style={{ color: 'grey' }}>(optional)</span>
            </Typography>
            <TextField
              autoComplete="off"
              fullWidth
              label="Address Line 2"
              name="addressLine2"
              value={values.addressLine2}
              onChange={handleChange}
              error={touched.addressLine2 && Boolean(errors.addressLine2)}
              helperText={touched.addressLine2 && errors.addressLine2}
              sx={textField}
            />
          </Grid>

          {/* State/UT */}
          <Grid size={{ xs: 6, sm: 6, md: 3 }}>
            <Typography variant="h6">State/UT</Typography>

            <SelectDropdown
              fullWidth
              label={`${!values.state ? 'Select' : ''}`}
              name="state"
              value={values.state}
              onChange={handleChangeState}
              error={touched.state && Boolean(errors.state)}
              helperText={touched.state && errors.state}
              options={sateOp}
              sx={styeleTextDropdwon}
            />
          </Grid>

          {/* District */}
          <Grid size={{ xs: 6, sm: 6, md: 3 }}>
            <Typography variant="h6">District</Typography>

            <SelectDropdown
              fullWidth
              label={`${!values.district ? 'Select' : ''}`}
              name="district"
              value={values.district}
              onChange={handleChange}
              error={touched.district && Boolean(errors.district)}
              helperText={touched.district && errors.district}
              options={districtOp}
              sx={styeleTextDropdwon}
              disabled={!values.state}
            />
          </Grid>

          {/* Town/City */}
          <Grid size={{ xs: 6, sm: 6, md: 3 }}>
            <Typography variant="h6">Town/City</Typography>
            <TextField
              autoComplete="off"
              fullWidth
              name="city"
              value={values.city}
              onChange={handleChange}
              error={touched.city && Boolean(errors.city)}
              helperText={touched.city && errors.city}
              sx={textField}
            />
          </Grid>

          {/* Pincode */}
          <Grid size={{ xs: 6, sm: 6, md: 3 }}>
            <Typography variant="h6">Pincode</Typography>
            <TextField
              autoComplete="off"
              fullWidth
              name="pincode"
              value={values.pincode}
              onChange={handleChange}
              error={touched.pincode && Boolean(errors.pincode)}
              helperText={touched.pincode && errors.pincode}
              sx={textField}
            />
          </Grid>

          <Grid size={12}>
            <FormControl>
              <Typography variant="h6">Specify the Location</Typography>
              <RadioGroup
                row
                name="location"
                value={values.location}
                onChange={handleChange}
                sx={{ mt: 1, color: 'grey' }}
              >
                {['Semi-Urban', 'Rural', 'Urban', 'Tribal'].map((loc) => (
                  <FormControlLabel
                    key={loc}
                    value={loc}
                    control={<Radio sx={{ color: 'grey' }} />}
                    label={loc}
                  />
                ))}
              </RadioGroup>
            </FormControl>
            {touched.location && errors.location && (
              <Typography color="error" variant="caption">
                {errors.location}
              </Typography>
            )}
          </Grid>

          {/* Website URL */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6">Website URL</Typography>
            <TextField
              autoComplete="off"
              fullWidth
              label="Website URL"
              name="website"
              value={values.website}
              onChange={handleChange}
              error={touched.website && Boolean(errors.website)}
              helperText={touched.website && errors.website}
              sx={textField}
            />
          </Grid>

          {/* Submit */}
          <Grid size={12}>
            <Box display={'flex'} justifyContent={'flex-end'} alignItems={'end'} mb={2}>
              <Button variant="contained" onClick={formik.handleSubmit} sx={buttonStyle}>
                Save & next
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ProfileInformationForm;
