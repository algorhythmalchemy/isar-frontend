import React, { useEffect } from "react";
import FeildShower from "../FeildShower";
import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import MuiFileUploadComponent from "@/components/FileUpload/MuiFileUploadComponent";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import { textField } from "../TextFieldStyle";
import { useFormik } from "formik";
import { fallbackSchema } from "./validationSchemas";

export default function DeclarationPayment({ previewData }) {
  const theme = useTheme();

  const requiredFields = ["affidavitUgcOthr", "gstNumber"];
  const formik = useFormik({
    initialValues: {
      affidavitUgcOthr: null,
      affidavitUgcOthrFileSize: 2,
      affidavitUgcOthrFileType: ".pdf",
      affidavitUgcOthrFileId: null,
      affidavitUgcOthrFileUrl: null,
      gstNumber: "",
    },
    validateOnBlur: true,
    validateOnChange: true,
    validationSchema: fallbackSchema,
    onSubmit: (values) => {
      console.log(values);
    },
  });

  const {
    values,
    touched,
    errors,
    handleChange,
    handleBlur,
    setFieldValue,
    setFieldTouched,
  } = formik;
  const requireSpan = () => {
    return <span style={{ color: `${theme.palette.error.main}` }}>*</span>;
  };
  let total = requiredFields.length;
  let answered = requiredFields.reduce(
    (count, field) =>
      count + (values[field] !== null && values[field] !== "" ? 1 : 0),
    0
  );

  // file releted functions

  const handleFileSelect = (file, error, fieldName) => {
    if (error) {
      formik.setFieldError(fieldName, error);
      formik.setFieldValue(fieldName, null);
    } else if (file) {
      const isPdf =
        file.type === "application/pdf" &&
        file.name.toLowerCase().endsWith(".pdf");
      if (!isPdf) {
        formik.setFieldError(fieldName, "Only PDF files are allowed");
        formik.setFieldValue(fieldName, null);
      } else {
        formik.setFieldValue(fieldName, file);
      }
    }
  };

  const handleFileClear = (fieldName) => {
    formik.setFieldValue(`${fieldName}`, null);
    formik.setFieldValue(`${fieldName}FileId`, null);
    formik.setFieldValue(`${fieldName}FileUrl`, null);
  };

  const handleUploadSuccess = (response, fieldName) => {
    if (response?.data?.mediaId) {
      formik.setFieldValue(`${fieldName}FileId`, response?.data?.mediaId);
      formik.setFieldValue(
        `${fieldName}FileUrl`,
        MEDIA_VIEW_URL + response?.data?.previewUrl
      );
    }
    return;
  };

  const handleUpload = async (file, fieldName) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("mediaPurpose", "testing");
    const existingMediaId = formik.values?.[`${fieldName}FileId`];
    const UpdatedFormData = new FormData();
    if (existingMediaId) {
      UpdatedFormData.append("file", file);
      UpdatedFormData.append("mediaVersionId", existingMediaId);
    }
    try {
      const res = existingMediaId
        ? await UpdateNewFile(UpdatedFormData) // update existing file
        : await UploadFile(formData);
      // const res = await UploadFile(formData); // <- actual API call
      if (res?.status === 200 || res?.success) {
        return res;
      } else {
        return {
          success: false,
          error: res?.message || "Unexpected server error.",
        };
      }
    } catch (error) {
      console.error("Upload error:", error);
      return {
        success: false,
        error:
          error?.response?.status === 500
            ? "Server error (500). Please try again later."
            : error.message === "Network Error"
            ? "Network error. Check your internet connection."
            : "Something went wrong while uploading.",
      };
    }
  };

  useEffect(() => {
    if (previewData?.declarationAndPayment) {
      formik.setFieldValue("step3", previewData?.declarationAndPayment);

      formik.setFieldValue(
        "affidavitUgcOthrFileId",
        previewData?.declarationAndPayment?.affidavitDocument?.fileId || ""
      );
      formik.setFieldValue(
        "gstNumber",
        previewData?.declarationAndPayment?.gstNumber || ""
      );
    }
  }, [previewData]);

  return (
    <Box>
      <FeildShower
        title="4. Declaration & Payment"
        answered={answered}
        total={total}
      />
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          <Grid size={12}>
            <Typography variant="h6">
              4.1 Upload a filled and signed Affidavit as per the template
              provided {requireSpan()}{" "}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              display={"flex"}
              alignItems="center"
              justifyContent={"flex-start"}
            >
              <MuiFileUploadComponent
                name={"affidavitUgcOthr"}
                value={values?.affidavitUgcOthr}
                onClear={() => {
                  handleFileClear(`affidavitUgcOthr`);
                }}
                acceptedFileTypes={values?.affidavitUgcOthrFileType}
                onFileSelect={(file, error) => {
                  handleFileSelect(file, error, "affidavitUgcOthr");
                  if (file != null) {
                    dispatch(setUploadFileTitle(true));
                  }
                }}
                onUpload={async (file) => {
                  const response = await handleUpload(file, "affidavitUgcOthr");
                  if (response?.success) {
                    handleUploadSuccess(response, "affidavitUgcOthr");
                    dispatch(setUploadFileTitle(false));
                    return response;
                  }
                }}
                maxFileSizeMB={values?.affidavitUgcOthrFileSize}
                fullWidth
                fError={formik.errors.affidavitUgcOthrFileId}
                onBlur={formik.handleBlur}
                title={"Choose a file"}
                mediaId={values.affidavitUgcOthrFileId || ""}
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
