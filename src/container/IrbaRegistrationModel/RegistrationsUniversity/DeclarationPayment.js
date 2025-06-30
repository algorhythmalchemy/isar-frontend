import React from 'react';
import FeildShower from '../FeildShower';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import MuiFileUploadComponent from '@/components/FileUpload/MuiFileUploadComponent';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { textField } from '../TextFieldStyle';

export default function DeclarationPayment({
  formik,
  handleUpload,
  handleUploadSuccess,
  handleFileSelect,
  handleFileClear,
  requireSpan,
}) {
  const { values, errors, touched, handleChange, handleBlur, setFieldValue } = formik;
  const theme = useTheme();

  const requiredFields = ['affidavitUgcOthr', 'gstNumber'];

  let total = requiredFields.length;
  let answered = requiredFields.reduce(
    (count, field) => count + (values[field] !== null && values[field] !== '' ? 1 : 0),
    0,
  );

  return (
    <Box>
      <FeildShower title="4. Declaration & Payment" answered={answered} total={total} />
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          <Grid size={12}>
            <Typography variant="h6">
              4.1 Upload a filled and signed Affidavit as per the template provided{' '}
              {requireSpan()}{' '}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box display={'flex'} alignItems="center" justifyContent={'flex-start'}>
              <MuiFileUploadComponent
                name={'affidavitUgcOthr'}
                value={values?.affidavitUgcOthr}
                onClear={() => {
                  handleFileClear(`affidavitUgcOthr`);
                }}
                acceptedFileTypes={values?.affidavitUgcOthrFileType}
                onFileSelect={(file, error) => handleFileSelect(file, error, 'affidavitUgcOthr')}
                onUpload={async (file) => {
                  const response = await handleUpload(file, 'affidavitUgcOthr');
                  if (response?.success) {
                    handleUploadSuccess(response, 'affidavitUgcOthr');
                    return response;
                  }
                }}
                maxFileSizeMB={values?.affidavitUgcOthrFileSize}
                fullWidth
                fError={formik.errors.affidavitUgcOthrFileId}
                onBlur={formik.handleBlur}
                title={'Choose a file'}
                mediaId={values.affidavitUgcOthrFileId || ''}
                formik={formik}
              />
            </Box>
          </Grid>

          <Grid size={12}>
            <Typography variant="h6">4.2 GST Number (if applicable)</Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              autoComplete="off"
              fullWidth
              placeholder="Enter GST number"
              name="gstNumber"
              value={values.gstNumber}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.gstNumber && Boolean(errors.gstNumber)}
              helperText={touched.gstNumber && errors.gstNumber}
              size="medium"
              sx={textField}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
