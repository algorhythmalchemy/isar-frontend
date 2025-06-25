import Grid from '@mui/material/Grid';
import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import FeildShower from './FeildShower';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import MuiFileUploadComponent from '@/components/FileUpload/MuiFileUploadComponent';
import Button from '@mui/material/Button';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import FormControl from '@mui/material/FormControl';
import RadioGroup from '@mui/material/RadioGroup';
import FormLabel from '@mui/material/FormLabel';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import TextField from '@mui/material/TextField';
import Container from '@mui/material/Container';
import HelpOutline from '@mui/icons-material/HelpOutline';
import HelpTooltip from './HelpToolTip';
import { buttonStyle } from './TextFieldStyle';
import { UploadFile } from '@/lib/axiosApiServices';
import { useSelector } from 'react-redux';
dayjs.extend(isSameOrAfter);

const minYear = dayjs('1700-01-01');
const maxYear = dayjs();

const validationSchema = Yup.object({
  affidavitUgcOthr: Yup.string().required('File is required'),

  doeotu: Yup.string().required('File is required'),
  doeotuDate: Yup.date().nullable().required('Date is required').typeError('Invalid date format'),
  bostugrad: Yup.string().required('This field is required'),

  // optional
  startYear1: Yup.date()
    .nullable()
    .test('startYear1-required', 'Year1 is required', function (value) {
      return this.parent.bostugrad !== 'yes' || (value && dayjs(value).isValid());
    })
    .test('startYear1-range', 'Must be from 1700 to today', function (value) {
      return this.parent.bostugrad !== 'yes' || !value
        ? true
        : dayjs(value).isBetween(minYear.subtract(1, 'day'), maxYear.add(1, 'day'), null, '[]');
    }),

  // endYear1: Yup.date()
  //   .nullable()
  //   .test('endYear1-required', 'Batch 1 End Year is required', function (value) {
  //     return this.parent.bostugrad !== 'yes' || (value && dayjs(value).isValid());
  //   })
  //   .test('endYear1-range', 'Must be from 1700 to today', function (value) {
  //     return this.parent.bostugrad !== 'yes' || !value
  //       ? true
  //       : dayjs(value).isBetween(minYear.subtract(1, 'day'), maxYear.add(1, 'day'), null, '[]');
  //   })
  //   .test('endYear1-after-start', 'End Year must be after or same as Start Year', function (value) {
  //     const { startYear1, bostugrad } = this.parent;
  //     if (bostugrad !== 'yes' || !value || !startYear1) return true;
  //     return dayjs(value).isSameOrAfter(dayjs(startYear1), 'year');
  //   }),

  startYear2: Yup.date()
    .nullable()
    .test('startYear2-required', 'Year2 is required', function (value) {
      return this.parent.bostugrad !== 'yes' || (value && dayjs(value).isValid());
    })
    .test('startYear2-range', 'Must be from 1700 to today', function (value) {
      return this.parent.bostugrad !== 'yes' || !value
        ? true
        : dayjs(value).isBetween(minYear.subtract(1, 'day'), maxYear.add(1, 'day'), null, '[]');
    }),

  // endYear2: Yup.date()
  //   .nullable()
  //   .test('endYear2-required', 'Batch 2 End Year is required', function (value) {
  //     return this.parent.bostugrad !== 'yes' || (value && dayjs(value).isValid());
  //   })
  //   .test('endYear2-range', 'Must be from 1700 to today', function (value) {
  //     return this.parent.bostugrad !== 'yes' || !value
  //       ? true
  //       : dayjs(value).isBetween(minYear.subtract(1, 'day'), maxYear.add(1, 'day'), null, '[]');
  //   })
  //   .test('endYear2-after-start', 'End Year must be after or same as Start Year', function (value) {
  //     const { startYear2, bostugrad } = this.parent;
  //     if (bostugrad !== 'yes' || !value || !startYear2) return true;
  //     return dayjs(value).isSameOrAfter(dayjs(startYear2), 'year');
  //   }),
});

export default function BasicEligibilityForm({ handleUpload }) {
  const [uploadedFileRes, setUploadedFileRes] = useState();
  // const instituteData = useSelector((state) => state.institute.data);
  const formik = useFormik({
    initialValues: {
      affidavitUgcOthr: '',
      affidavitUgcOthrFileId: null,

      doeotu: '',
      doeotuDate: null,
      bostugrad: '',
      // optional
      startYear1: null,
      // endYear1: null,
      startYear2: null,
      // endYear2: null,
    },
    validateOnBlur: true,
    validateOnChange: true,
    // validationSchema,
    onSubmit: (values) => {
      console.log('Submitted Data:', values);
      setOpen(true);
    },
  });
  const handleFileSelect = (file, error, fieldName) => {
    if (error) {
      console.log('File selection error:', error);
      formik.setFieldValue(fieldName, '');
    } else {
      console.log('Selected file:', file);
    }
  };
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
  // const handleUpload = async (file) => {
  //   console.log('Uploading file:', file);
  //   if (!file) {
  //     return { success: false, error: 'No file provided.' };
  //   }
  //   if (!file.name.toLowerCase().endsWith('.pdf') || file.type !== 'application/pdf') {
  //     return { success: false, error: 'Only PDF files are allowed.' };
  //   }
  //   if (!instituteData?.id) {
  //     return { success: false, error: 'User ID is missing.' };
  //   }
  //   const formData = new FormData();
  //   formData.append('file', file.name);
  //   formData.append('userId', instituteData.id);
  //   formData.append('mediaPurpose', 'testing');
  //   try {
  //     const res = await UploadFile(formData);

  //     setUploadedFileRes(res);
  //     return { success: true, message: 'PDF file uploaded successfully!' };
  //   } catch (error) {
  //     console.error('Upload error:', error);
  //     setUploadedFileRes({ error: 'Upload failed. Please try again.' });
  //     return { success: false, error: 'Failed to upload PDF file.' };
  //   }
  // };

  const values = formik.values;
  // const bostugradYes = values.bostugrad === 'yes';

  const requiredFields = ['affidavitUgcOthr', 'doeotu', 'bostugrad'];
  // const optionalFields = ['startYear1', 'endYear1', 'startYear2', 'endYear2'];

  // let total = 0;
  // let answered = 0;

  // // Count required fields
  // requiredFields.forEach((field) => {
  //   total++;
  //   if (values[field] !== null && values[field] !== '') answered++;
  // });

  // // Conditionally count optional fields
  // if (bostugradYes) {
  //   optionalFields.forEach((field) => {
  //     total++;
  //     if (values[field] !== null && values[field] !== '') answered++;
  //   });
  // }
  let total = requiredFields.length;
  let answered = requiredFields.reduce(
    (count, field) => count + (values[field] !== null && values[field] !== '' ? 1 : 0),
    0,
  );
  return (
    <Box>
      <FeildShower title="1. Basic Eligibility" answered={answered} total={total} />
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          <Typography variant="h6">
            Affidavit in confirmation of the above details and for having complied with Rules &
            Regulations of Central Government, State Government, UGC and other applicable SRA
            <HelpTooltip title="Upload Affidavit" />
          </Typography>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box display={'flex'} alignItems="center" justifyContent={'flex-start'} mt={1}>
              <MuiFileUploadComponent
                name={'affidavitUgcOthr'}
                acceptedFileTypes=".pdf"
                onFileSelect={(file, error) => handleFileSelect(file, error, 'affidavitUgcOthr')}
                onUpload={async (file) => {
                  const response = await handleUpload(file);
                  handleUploadSuccess(response, 'affidavitUgcOthrFileId');
                  return response;
                }}
                maxFileSizeMB={0.2}
                fullWidth
                fError={formik.values.affidavitUgcOthr}
                onBlur={formik.handleBlur}
                title={'Choose a file'}
              />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box mt={1}>
              <Button
                variant="contained"
                sx={{
                  height: '43px',
                  mb: 2,
                  mx: 2,
                  padding: 2.5,
                  backgroundColor: '#d2dfff',
                  borderRadius: '10px',
                  color: '#162f6a',
                  textTransform: 'none',
                  '&:hover': {
                    backgroundColor: '#c0d0ff',
                  },
                  gap: 1,
                }}
              >
                <DescriptionOutlinedIcon sx={{ color: '#162f6a' }} />
                <Typography
                  sx={{
                    fontFamily: "'Noto Sans', Helvetica, sans-serif",
                    fontSize: '18px',
                    fontWeight: 400,
                    letterSpacing: '0.5px',
                    lineHeight: '24.3px',
                  }}
                >
                  Download Template
                </Typography>
              </Button>
            </Box>
          </Grid>

          <Grid size={12}>
            <Typography variant="h6">
              Date of establishment of the University &nbsp;
              <HelpTooltip title="(Upload University Grants Commission's approval letter and University Act or any other approval" />
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box display={'flex'} alignItems="center" justifyContent={'flex-start'}>
              <MuiFileUploadComponent
                name={'doeotu'}
                acceptedFileTypes=".pdf"
                onFileSelect={(file, error) => handleFileSelect(file, error, 'doeotu')}
                onUpload={async (file) => {
                  const response = await handleUpload(file);
                  handleUploadSuccess(response, 'doeotu');
                  return response;
                }}
                maxFileSizeMB={0.2}
                fullWidth
                fError={formik.values.doeotu}
                onBlur={formik.handleBlur}
                title={'Choose a file'}
              />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <DatePicker
              views={['year', 'month']}
              label="Select date (MM-YYYY)"
              value={formik.values.doeotuDate}
              onChange={(value) => formik.setFieldValue('doeotuDate', value)}
              onBlur={formik.handleBlur}
              minDate={minYear}
              maxDate={maxYear}
              renderInput={(params) => (
                <TextField
                  autoComplete="off"
                  {...params}
                  placeholder="Select date (MM-YYYY)"
                  name="doeotuDate"
                  error={formik.touched.doeotuDate && Boolean(formik.errors.doeotuDate)}
                  helperText={formik.touched.doeotuDate && formik.errors.doeotuDate}
                  variant="outlined"
                  fullWidth
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      height: '24px',
                      borderRadius: '12px', // Rounded corners
                      paddingRight: '8px',
                    },
                    '& .MuiInputBase-input': {
                      padding: '10px 14px',
                    },
                    '& .MuiSvgIcon-root': {
                      color: '#162f6a', // Calendar icon color
                    },
                  }}
                  slotProps={{
                    inputLabel: {
                      shrink: true,
                    },
                  }}
                />
              )}
            />
            {/*  <ClickableDateField
              name="doeotuDate"
              label="Select Date"
              value={formik.values.doeotuDate}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="MM/YYYY"
            
            /> */}
          </Grid>

          <Grid size={12}>
            <FormControl>
              <Typography id="demo-bostugrad" variant="h6">
                1.3 Whether the University has record of atleast two batches of students graduated?
              </Typography>
              <RadioGroup
                row
                name="bostugrad"
                value={formik.values.bostugrad}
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
              {formik.touched.bostugrad && formik.errors.bostugrad && (
                <Typography color="error">{formik.errors.bostugrad}</Typography>
              )}
            </FormControl>
          </Grid>

          {formik.values.bostugrad === 'yes' && (
            <>
              <Grid>
                <Box>
                  <HelpTooltip title="Year of graduation of latest Batch" />
                </Box>
                <DatePicker
                  views={['year']}
                  label="Year1"
                  value={formik.values.startYear1}
                  onChange={(val) => formik.setFieldValue('startYear1', val)}
                  onBlur={formik.handleBlur}
                  minDate={minYear}
                  maxDate={maxYear}
                  renderInput={(params) => <TextField autoComplete="off" fullWidth {...params} />}
                  sx={{
                    maxWidth: '100px',
                    backgroundColor: '#D2DFFF',
                  }}
                />
                {formik.touched.startYear1 && formik.errors.startYear1 && (
                  <Typography color="error">{formik.errors.startYear1}</Typography>
                )}
              </Grid>

              {/* <Grid>
              <DatePicker
                views={['year']}
                label="End Year"
                value={formik.values.endYear1}
                onChange={(val) => formik.setFieldValue('endYear1', val)}
                onBlur={formik.handleBlur}
                minDate={minYear}
                maxDate={maxYear}
                renderInput={(params) => <TextField
autoComplete="off" fullWidth {...params} />}
              />
              {formik.touched.endYear1 && formik.errors.endYear1 && (
                <Typography color="error">{formik.errors.endYear1}</Typography>
              )}
            </Grid>

            <Grid size={12}>
              <Typography variant="subtitle1">Batch 2</Typography>
            </Grid> */}

              <Grid>
                <Box>
                  <HelpTooltip title="Year of graduation of second latest Batch" />
                </Box>
                <DatePicker
                  views={['year']}
                  label="Year2"
                  value={formik.values.startYear2}
                  onChange={(val) => formik.setFieldValue('startYear2', val)}
                  onBlur={formik.handleBlur}
                  minDate={minYear}
                  maxDate={maxYear}
                  renderInput={(params) => <TextField autoComplete="off" fullWidth {...params} />}
                  sx={{
                    maxWidth: '100px',
                    backgroundColor: '#D2DFFF',
                  }}
                  s
                />
                {formik.touched.startYear2 && formik.errors.startYear2 && (
                  <Typography color="error">{formik.errors.startYear2}</Typography>
                )}
              </Grid>
              {/* 
            <Grid>
              <DatePicker
                views={['year']}
                label="End Year"
                value={formik.values.endYear2}
                onChange={(val) => formik.setFieldValue('endYear2', val)}
                onBlur={formik.handleBlur}
                minDate={minYear}
                maxDate={maxYear}
                renderInput={(params) => <TextField
autoComplete="off" fullWidth {...params} />}
              />
              {formik.touched.endYear2 && formik.errors.endYear2 && (
                <Typography color="error">{formik.errors.endYear2}</Typography>
              )}
            </Grid> */}
            </>
          )}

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
}
