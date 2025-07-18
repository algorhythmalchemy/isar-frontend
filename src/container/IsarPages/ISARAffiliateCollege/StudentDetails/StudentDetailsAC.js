import React, { useRef, useState } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Grid from "@mui/system/Grid";

import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DownloadIcon from "@mui/icons-material/Download";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

import { useFormik, FormikProvider, FieldArray } from "formik";
import { useTranslation } from "react-i18next";
import * as Yup from "yup";

import { uploadExcelFile } from "../ISARAffiliateCollegeAPIServices";

import GlobalSectionHeader from "@/components/GlobalSectionHeader";

import {
  SAMPLE_SURVEY_FILE_ALUMNI,
  SAMPLE_SURVEY_FILE_STUDENT,
} from "@/lib/apiConstant";

const noteItems = [
  "Please use only xls format for uploading.",
  "Please Upload Maximum 500 entries per one Excel File.",
  "Please Ensure that Excel File contain only 1 Sheet.",
  "Sample images of Excel File: Correct ✅ Wrong ❌",
  "All fields are Mandatory",
  '"Email ID" and "Enrolment ID" must be unique',
  "Do not use formulas in excel sheet.",
  "Do not use single quotes or special characters in excel sheet.",
  "Please enter Year of joining in yyyy format.",
];

const surveyDownloads = [
  {
    label: "Student Survey",
    filePath: SAMPLE_SURVEY_FILE_STUDENT,
    fileName: "studentfile.xlsx",
  },
  {
    label: "Alumni Survey",
    filePath: SAMPLE_SURVEY_FILE_ALUMNI,
    fileName: "alumnifile.xlsx",
  },
];

const StudentDetailsAC = () => {
  const { t } = useTranslation();
  const [uploadStatus, setUploadStatus] = useState({});
  const inputRefs = useRef([]);

  const handleDownload = (filePath, fileName) => {
    const link = document.createElement("a");
    link.href = filePath;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const initialValues = {
    uploads: [
      { label: "Upload for Student", file: null, purpose: "STUDENT_SURVEY" },
      { label: "Upload for Alumni", file: null, purpose: "ALUMNI_SURVEY" },
    ],
  };

  const validationSchema = Yup.object({
    uploads: Yup.array().of(
      Yup.object().shape({
        file: Yup.mixed()
          .required("File is required")
          .test("fileFormat", "Only .xls or .xlsx allowed", (value) =>
            value ? /\.(xls|xlsx)$/i.test(value.name) : false
          ),
      })
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      console.log("Form submitted", values);
    },
  });

  const handleFileChange = async (index, e) => {
    const file = e.target.files[0];

    if (file) {
      // Just update Formik state, don't upload immediately
      formik.setFieldValue(`uploads.${index}.file`, file);
      formik.setFieldTouched(`uploads.${index}.file`, true);
    }
  };

  // Handle file removal and reset input value
  const handleRemoveFile = (index) => {
    // Reset the file input value by manually clearing the file input
    inputRefs.current[index].value = null;

    // Clear the file from Formik and uploadStatus
    setUploadStatus({
      ...uploadStatus,
      [index]: { success: false, mediaId: null, previewUrl: null },
    });
    formik.setFieldValue(`uploads.${index}.file`, null); // Clear file in Formik state
    formik.setFieldTouched(`uploads.${index}.file`, false);
  };

  const handleFileUpload = async (index) => {
    const file = formik.values.uploads[index].file;
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("mediaPurpose", formik.values.uploads[index].purpose);

    try {
      const response = await uploadExcelFile(formData);
      console.log("File uploaded successfully:", response);

      setUploadStatus((prev) => ({
        ...prev,
        [index]: {
          success: true,
          mediaId: response.data.mediaId,
          previewUrl: response.data.previewUrl,
        },
      }));
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };

  return (
    <Box p={2}>
      {/* Instructions & Download sample section */}
      <Box sx={{ backgroundColor: "#f5f8fc", p: 2 }}>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          {t("Student details for satisfaction survey")}
        </Typography>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          {t("Instructions")}
        </Typography>
        <Paper
          variant="outlined"
          sx={{ p: 2, backgroundColor: "#fff", borderRadius: 2 }}
        >
          <List sx={{ pl: 1 }}>
            {noteItems.map((item, index) => (
              <ListItem
                key={index}
                alignItems="center"
                disableGutters
                sx={{ padding: 0, marginBottom: 0 }}
              >
                <ListItemIcon sx={{ minWidth: "20px" }}>
                  <FiberManualRecordIcon sx={{ fontSize: 8, color: "red" }} />
                </ListItemIcon>
                <ListItemText primary={t(item)} />
              </ListItem>
            ))}
          </List>
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
            {t("Please Download the prescribed excel format")}
          </Typography>
          <Grid container spacing={2}>
            {surveyDownloads.map(({ label, filePath, fileName }, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<DownloadIcon />}
                  onClick={() => handleDownload(filePath, fileName)}
                  sx={{
                    backgroundColor: "#dbeafe",
                    color: "#1e3a8a",
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "#bfdbfe",
                    },
                  }}
                >
                  {t(label)}
                </Button>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </Box>

      {/* Upload Section */}
      <Box mt={2}>
        <GlobalSectionHeader title="Upload Student Details" />
        <Paper
          variant="outlined"
          sx={{ p: 2, backgroundColor: "#fff", borderRadius: 2 }}
        >
          <Typography variant="body1" mb={2}>
            {t(
              "Upload the students details in prescribed format (.xls or .xlsx)"
            )}
          </Typography>
          <FormikProvider value={formik}>
            <form onSubmit={formik.handleSubmit}>
              <FieldArray name="uploads">
                {() =>
                  formik.values.uploads.map((upload, index) => (
                    <Grid
                      container
                      spacing={2}
                      alignItems="center"
                      mb={2}
                      key={index}
                    >
                      <Grid size={{ xs: 12 }}>
                        <Typography variant="body2" fontWeight="600">
                          {t(upload.label)}
                        </Typography>
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }} md={5.5}>
                        <input
                          hidden
                          type="file"
                          accept=".xls,.xlsx"
                          onChange={(e) => handleFileChange(index, e)}
                          ref={(el) => (inputRefs.current[index] = el)}
                        />
                        <TextField
                          fullWidth
                          placeholder="Choose a file"
                          name={`uploads.${index}.file`}
                          value={upload.file ? upload.file.name : ""}
                          onClick={() => {
                            if (!uploadStatus[index]?.success) {
                              inputRefs.current[index]?.click();
                            }
                          }}
                          InputProps={{
                            readOnly: true,
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton
                                  onClick={(e) => {
                                    // Prevent the click from bubbling up to the TextField
                                    e.stopPropagation();

                                    // Only upload if file is selected and not already uploaded
                                    if (
                                      upload.file &&
                                      !uploadStatus[index]?.success
                                    ) {
                                      handleFileUpload(index);
                                    }
                                  }}
                                  disabled={
                                    !upload.file || uploadStatus[index]?.success
                                  }
                                >
                                  <CloudUploadIcon />
                                </IconButton>
                              </InputAdornment>
                            ),
                          }}
                          disabled={uploadStatus[index]?.success}
                          error={
                            !!formik.errors.uploads?.[index]?.file &&
                            formik.touched.uploads?.[index]?.file
                          }
                          helperText={
                            uploadStatus[index]?.success
                              ? "File uploaded successfully"
                              : upload.file
                              ? "Click the upload icon to upload the file"
                              : formik.touched.uploads?.[index]?.file &&
                                formik.errors.uploads?.[index]?.file
                          }
                        />
                      </Grid>

                      {/* Conditional rendering of buttons */}
                      {uploadStatus[index]?.success && (
                        <Grid size={{ xs: 12 }}>
                          <Box display="flex" gap={2}>
                            <Button
                              size="small"
                              variant="contained"
                              onClick={() =>
                                window.open(
                                  uploadStatus[index]?.previewUrl,
                                  "_blank"
                                )
                              }
                            >
                              {t("View File")}
                            </Button>
                            <Button
                              size="small"
                              variant="contained"
                              color="error"
                              onClick={() => handleRemoveFile(index)}
                            >
                              {t("Remove File")}
                            </Button>
                          </Box>
                        </Grid>
                      )}
                    </Grid>
                  ))
                }
              </FieldArray>
              <Box textAlign="right">
                <Button type="submit" variant="contained" sx={{ mt: 2 }}>
                  {t("Submit")}
                </Button>
              </Box>
            </form>
          </FormikProvider>
        </Paper>
      </Box>
    </Box>
  );
};

export default StudentDetailsAC;
