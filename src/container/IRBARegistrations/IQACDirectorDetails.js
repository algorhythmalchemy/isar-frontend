// IQACDirectorDetails.tsx

import React from 'react';
import {
  Box,
  Button,
  Container,
  Divider,
  Grid,
  InputAdornment,
  TextField,
  Typography,
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import FeildShower from './FeildShower';
import PaymentForIRBA from './Payment';
import { buttonStyle, textField } from './TextFieldStyle';

// Custom Email Regex
const emailRegex =
  /^[_A-Za-z0-9-\+]+(\.[_A-Za-z0-9-]+)*@[A-Za-z0-9-]+(\.[A-Za-z0-9]+)*(\.[A-Za-z]{2,})$/;

const IQACDirectorDetails = ({ handleNext, handleBack }) => {
  const formik = useFormik({
    initialValues: {
      name: '',
      designation: '',
      mobile: '',
      alternateMobile: '',
      officialEmail: '',
      alternateEmail: '',
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Name is required'),
      designation: Yup.string().required('Designation is required'),
      mobile: Yup.string()
        .matches(/^[0-9]{10}$/, 'Enter valid 10-digit mobile number')
        .required('Mobile number is required'),
      alternateMobile: Yup.string()
        .matches(/^[0-9]{10}$/, 'Enter valid 10-digit mobile number')
        .notRequired(),
      officialEmail: Yup.string()
        .matches(emailRegex, 'Enter a valid email')
        .required('Official email is required'),
      alternateEmail: Yup.string().matches(emailRegex, 'Enter a valid email').notRequired(),
    }),
    onSubmit: (values) => {
      console.log('Submitted Data:', values);
    },
  });

  const values = formik.values;

  const requiredFields = ['name', 'designation', 'mobile', 'officialEmail'];

  let total = requiredFields.length;
  let answered = requiredFields.reduce(
    (count, field) => count + (values[field] !== null && values[field] !== '' ? 1 : 0),
    0,
  );

  return (
    <Box>
      <FeildShower title="5. Quality Information" answered={answered} total={total} />
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          {/* 1. Name */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="h6" gutterBottom>
              Name of the IQAC Director / Coordinator Details
            </Typography>
            <TextField
              autoComplete="off"
              fullWidth
              // label="Name of the IQAC Director / Coordinator"
              placeholder="Name of the IQAC Director / Coordinator"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
              sx={textField}
            />
          </Grid>

          {/* 2. Designation */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="h6" gutterBottom>
              Designation
            </Typography>
            <TextField
              autoComplete="off"
              fullWidth
              // label="Designation"
              name="designation"
              value={formik.values.designation}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.designation && Boolean(formik.errors.designation)}
              helperText={formik.touched.designation && formik.errors.designation}
              sx={textField}
            />
          </Grid>

          {/* 3. Mobile Number */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="h6" gutterBottom>
              Mobile Number
            </Typography>
            <TextField
              autoComplete="off"
              fullWidth
              // label="Mobile Number"
              name="mobile"
              value={formik.values.mobile}
              placeholder="Enter your mobile number"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.mobile && Boolean(formik.errors.mobile)}
              helperText={formik.touched.mobile && formik.errors.mobile}
              slotProps={{
                inputMode: 'numeric',
                maxLength: 10,
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <span sx={{ display: 'flex', alignItems: 'center' }}>
                        +91
                        <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />
                      </span>
                    </InputAdornment>
                  ),
                },
              }}
              sx={textField}
            />
          </Grid>

          {/* 4. Alternate Mobile */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="h6" gutterBottom>
              Alternate Number
            </Typography>
            <TextField
              autoComplete="off"
              fullWidth
              // label="Alternate Number"
              placeholder="Enter your mobile number"
              name="alternateMobile"
              value={formik.values.alternateMobile}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.alternateMobile && Boolean(formik.errors.alternateMobile)}
              helperText={formik.touched.alternateMobile && formik.errors.alternateMobile}
              slotProps={{
                inputMode: 'numeric',
                maxLength: 10,
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <span sx={{ display: 'flex', alignItems: 'center' }}>
                        +91
                        <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />
                      </span>
                    </InputAdornment>
                  ),
                },
              }}
              sx={textField}
            />
          </Grid>

          {/* 5. Official Email */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="h6" gutterBottom>
              Official e-mail
            </Typography>
            <TextField
              autoComplete="off"
              fullWidth
              // label="Official Email"
              name="officialEmail"
              value={formik.values.officialEmail}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.officialEmail && Boolean(formik.errors.officialEmail)}
              helperText={formik.touched.officialEmail && formik.errors.officialEmail}
              sx={textField}
            />
          </Grid>

          {/* 6. Alternate Email */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="h6" gutterBottom>
              Alternate e-mail
            </Typography>
            <TextField
              autoComplete="off"
              fullWidth
              // label="Alternate Email"
              name="alternateEmail"
              value={formik.values.alternateEmail}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.alternateEmail && Boolean(formik.errors.alternateEmail)}
              helperText={formik.touched.alternateEmail && formik.errors.alternateEmail}
              sx={textField}
            />
          </Grid>
          {/* Submit */}
          <Grid size={12}>
            <Box display={'flex'} justifyContent={'flex-end'} alignItems={'end'} mb={2}>
              <Button variant="contained" onClick={formik.handleSubmit} sx={buttonStyle}>
                Save
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
      <FeildShower title="6. Preview" answered={0} total={1} />
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          <Grid size={12}>
            <Typography variant="h6" gutterBottom>
              All your details are validated. Click Preview button to review all the information
              you’ve entered before final submission.
            </Typography>
          </Grid>
        </Grid>
        <Grid size={12}>
          <Box display={'flex'} justifyContent={'flex-end'} alignItems={'end'} mb={2} gap={2}>
            <Button variant="outlined" sx={buttonStyle} onClick={handleBack}>
              Back
            </Button>
            <Button variant="outlined" sx={buttonStyle}>
              Preview
            </Button>

            <PaymentForIRBA />
          </Box>
        </Grid>
      </Container>
    </Box>
  );
};

export default IQACDirectorDetails;
