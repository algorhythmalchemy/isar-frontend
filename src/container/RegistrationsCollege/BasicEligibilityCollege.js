import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import React from 'react';
import FeildShower from '../IRBARegistrations/FeildShower';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import HelpTooltip from '../IRBARegistrations/HelpToolTip';
import Container from '@mui/material/Container';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { useTheme } from '@mui/material/styles';
import TextField from '@mui/material/TextField';

// icon
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import DownloadIcon from '@mui/icons-material/Download';
import { maxYear, minYear } from './validationSchemas';
import MuiFileUploadComponent from '@/components/FileUpload/MuiFileUploadComponent';
import FormControl from '@mui/material/FormControl';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import dayjs from 'dayjs';

/* Icon ends */

export default function BasicEligibilityCollege({
  formik,
  handleUpload,
  handleUploadSuccess,
  handleFileSelect,
  handleFileClear,
  requireSpan,
}) {
  const { values, errors, touched, handleChange, handleBlur, setFieldValue, setFieldTouched } =
    formik;
  const theme = useTheme();
  const requiredFields = ['doeotuDate', 'doeotu', 'bostugrad'];
  let total = requiredFields.length;
  let answered = requiredFields.reduce(
    (count, field) => count + (values[field] !== null && values[field] !== '' ? 1 : 0),
    0,
  );

  const minStartYear1 = values?.doeotuDate
    ? dayjs(values.doeotuDate).add(2, 'year').startOf('year')
    : dayjs(minYear); // if minYear is already a Day.js object; if not, convert

  const minStartYear2 = values?.doeotuDate
    ? dayjs(values.doeotuDate).add(2, 'year').startOf('year')
    : dayjs(minYear); // if minYear is already a Day.js object; if not, convert

  return (
    <Box>
      <FeildShower title="1. Basic Eligibility" answered={answered} total={total} />
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          <Grid size={12}>
            <Typography variant="h6">
              1.1 Institutions are required to submit an Affidavit related to submission of valid
              data for IRBA and ISAR. You are required to submit the signed copy of the Affidavit at
              the end of the IRBA submission. Please read the Affidavit before proceeding further.
            </Typography>
          </Grid>
          <Grid size={12}>
            <Box>
              <Button
                variant="contained"
                sx={{
                  height: '43px',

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
                startIcon={<DownloadIcon color="primary" />}
              >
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
              1.2 Date of establishment of the College {requireSpan()}
              <HelpTooltip title="(Upload University Grants Commission's approval letter and University Act or any other approval" />
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <DatePicker
              views={['year', 'month']}
              label="Select date (MM-YYYY)"
              value={values?.doeotuDate}
              onChange={(value) => {
                setFieldValue('doeotuDate', value);
                setFieldTouched('doeotuDate', true, true);
              }}
              onBlur={handleBlur}
              minDate={minYear}
              maxDate={maxYear}
              renderInput={(params) => (
                <TextField
                  autoComplete="off"
                  {...params}
                  placeholder="Select date (MM-YYYY)"
                  name="doeotuDate"
                  error={touched?.doeotuDate && Boolean(errors?.doeotuDate)}
                  helperText={touched?.doeotuDate && errors?.doeotuDate}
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
            {touched?.doeotuDate && errors?.doeotuDate && (
              <Typography color="error">{errors?.doeotuDate}</Typography>
            )}
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box display={'flex'} alignItems="center" justifyContent={'flex-start'}>
              <MuiFileUploadComponent
                name={'doeotu'}
                value={values?.doeotu}
                onClear={() => {
                  handleFileClear('doeotu');
                }}
                acceptedFileTypes=".pdf"
                onFileSelect={(file, error) => handleFileSelect(file, error, 'doeotu')}
                onUpload={async (file) => {
                  const response = await handleUpload(file);
                  if (response?.success) {
                    handleUploadSuccess(response, 'doeotu');
                    return response;
                  }
                }}
                maxFileSizeMB={values.doeotuFileSize}
                fullWidth
                fError={errors?.doeotu}
                onBlur={handleBlur}
                title={'Choose a file'}
              />
            </Box>
          </Grid>
          <Grid size={12}>
            <FormControl>
              <Typography id="demo-bostugrad" variant="h6">
                1.3 Whether the Colleges has record of atleast two batches of students graduated?
                {requireSpan()}
              </Typography>
              <RadioGroup
                row
                name="bostugrad"
                value={values?.bostugrad}
                onChange={handleChange}
                onBlur={handleBlur}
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
              {touched?.bostugrad && errors?.bostugrad && (
                <Typography color="error">{errors?.bostugrad}</Typography>
              )}
            </FormControl>
          </Grid>
          {values?.bostugrad === 'yes' && (
            <>
              <Grid>
                <Box>
                  <HelpTooltip title="Year of graduation of latest Batch" />
                </Box>
                <DatePicker
                  views={['year']}
                  label="Academic Year1"
                  value={values?.startYear1}
                  onChange={(val) => {
                    setFieldValue('startYear1', val);
                    setFieldTouched('startYear1', true, true); // mark as touched;
                  }}
                  onBlur={handleBlur}
                  minDate={minStartYear1}
                  maxDate={maxYear}
                  renderInput={(params) => <TextField autoComplete="off" fullWidth {...params} />}
                  sx={{
                    backgroundColor: '#D2DFFF',
                  }}
                />

                {touched?.startYear1 && errors?.startYear1 && (
                  <Typography color="error">{errors?.startYear1}</Typography>
                )}
              </Grid>

              <Grid>
                <Box>
                  <HelpTooltip title="Year of graduation of second latest Batch" />
                </Box>
                <DatePicker
                  views={['year']}
                  label="Academic Year2"
                  value={values?.startYear2}
                  onChange={(val) => {
                    setFieldValue('startYear2', val);
                    setFieldTouched('startYear2', true, true);
                  }}
                  onBlur={handleBlur}
                  minDate={minStartYear2}
                  maxDate={maxYear}
                  renderInput={(params) => <TextField autoComplete="off" fullWidth {...params} />}
                  sx={{
                    backgroundColor: '#D2DFFF',
                  }}
                  s
                />
                {touched?.startYear2 && errors?.startYear2 && (
                  <Typography color="error">{errors?.startYear2}</Typography>
                )}
              </Grid>
            </>
          )}
        </Grid>
      </Container>
    </Box>
  );
}
