import React, { useEffect, useRef, useState } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import Grid from "@mui/system/Grid";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ClearIcon from "@mui/icons-material/Clear";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DownloadIcon from "@mui/icons-material/Download";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import VisibilityIcon from "@mui/icons-material/Visibility";

import { FieldArray, FormikProvider, useFormik } from "formik";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import * as Yup from "yup";

import GlobalSectionHeader from "@/components/GlobalSectionHeader";
import useNotifier from "@/components/NotifierProvider/useNotifier";

import {
  getStudentDetails,
  PreviewFilePdf,
  submitStudentDetails,
  uploadSurveyFile,
} from "../ISARAutonomousAPIServices";

import { useAuth } from "@/context/AuthContext";

import {
  SAMPLE_SURVEY_FILE_ALUMNI_XLS,
  SAMPLE_SURVEY_FILE_ALUMNI_XLSX,
  SAMPLE_SURVEY_FILE_STUDENT_XLS,
  SAMPLE_SURVEY_FILE_STUDENT_XLSX,
} from "@/lib/apiConstant";

import routes from "@/utils/routes";

const noteItems = [
  "Please use only .xls OR .xlsx format for uploading.",
  "Please Upload Maximum 500 entries per one Excel File.",
  "Please Ensure that Excel File contain only 1 Sheet.",
  "Sample images of Excel File: Correct ✅ Wrong ❌",
  "All fields are Mandatory",
  '"Email ID" and "Enrollment ID" must be unique',
  "Do not use formulas in excel sheet.",
  "Do not use single quotes or special characters in excel sheet.",
  "Please enter Year of joining in yyyy format.",
];

const studentDownloads = [
  {
    label: "(.xlsx)",
    filePath: SAMPLE_SURVEY_FILE_STUDENT_XLSX,
    fileName: "studentfile.xlsx",
  },
  {
    label: "(.xls)",
    filePath: SAMPLE_SURVEY_FILE_STUDENT_XLS,
    fileName: "studentfile.xlsx",
  },
];

const alumniDownloads = [
  {
    label: "(.xlsx)",
    filePath: SAMPLE_SURVEY_FILE_ALUMNI_XLSX,
    fileName: "alumnifile.xlsx",
  },
  {
    label: "(.xls)",
    filePath: SAMPLE_SURVEY_FILE_ALUMNI_XLS,
    fileName: "alumnifile.xlsx",
  },
];

const StudentDetailsATC = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;
  const { notify } = useNotifier();

  const [uploadStatus, setUploadStatus] = useState({});
  const inputRefs = useRef([]);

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
      const payload = {
        studentData: [],
        alumniData: [],
      };

      values.uploads.forEach((upload, index) => {
        const status = uploadStatus[index];
        if (status?.success) {
          if (upload.purpose === "STUDENT_SURVEY") {
            payload.studentData.push({
              purpose: upload.purpose,
              fileId: status.mediaId,
              previewUrl: status.previewUrl,
              optionId: "0",
              questionId: "0",
            });
          } else if (upload.purpose === "ALUMNI_SURVEY") {
            payload.alumniData.push({
              purpose: upload.purpose,
              fileId: status.mediaId,
              previewUrl: status.previewUrl,
              optionId: "1",
              questionId: "1",
            });
          }
        }
      });

      handleSubmit(payload);
    },
  });

  const handleSubmit = (payload) => {
    submitStudentDetails(payload, InstId)
      .then((res) => {
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        if (res) {
          router.push({
            pathname: routes?.ISAR_PAYMENT,
            query: { attributeType: "autonomous" },
          });
        }
      })
      .catch((err) => {
        notify({
          message: err?.message || "Something went wrong",
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
      })
      .finally(() => {});
  };

  const handleDownloadSample = (filePath, fileName) => {
    const link = document.createElement("a");
    link.href = filePath;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleFileChange = async (index, e) => {
    const file = e.target.files[0];

    if (file) {
      // Clear previous upload status errors when new file is selected
      setUploadStatus((prev) => ({
        ...prev,
        [index]: {
          ...prev[index],
          success: false,
          errorMessages: [],
          errorMessagesRaw: {},
        },
      }));

      // Just update Formik state, don't upload immediately
      formik.setFieldValue(`uploads.${index}.file`, file);
      formik.setFieldTouched(`uploads.${index}.file`, true);
    }
  };

  // Handle file removal and reset input value
  const handleRemoveFile = (index) => {
    // Check if the inputRef exists before setting value
    if (inputRefs.current[index]) {
      inputRefs.current[index].value = null;
    }

    // Clear the file from Formik and uploadStatus
    setUploadStatus((prev) => ({
      ...prev,
      [index]: { success: false, mediaId: null, previewUrl: null },
    }));
    formik.setFieldValue(`uploads.${index}.file`, null); // Clear file in Formik state
    formik.setFieldTouched(`uploads.${index}.file`, false);
  };

  const handleFileUpload = async (index) => {
    const file = formik.values.uploads[index].file;
    if (!file) return;

    // Skip upload if this is an existing file (already uploaded)
    if (file.isExisting) {
      // File is already uploaded, just update the upload status
      setUploadStatus((prev) => ({
        ...prev,
        [index]: {
          success: true,
          mediaId: file.mediaId,
          previewUrl: prev[index]?.previewUrl || null,
          errorMessages: [],
        },
      }));
      return;
    }

    // Proceed with normal upload for new files
    const formData = new FormData();
    formData.append("file", file);
    formData.append("mediaPurpose", formik.values.uploads[index].purpose);

    try {
      const response = await uploadSurveyFile(formData);

      setUploadStatus((prev) => ({
        ...prev,
        [index]: {
          success: true,
          mediaId: response.data.mediaId,
          previewUrl: response.data.previewUrl,
          errorMessages: [],
        },
      }));
    } catch (error) {
      const apiResponse = error.response?.data;
      const rawErrors = apiResponse?.errors || {};
      const errorMessages = Object.values(rawErrors).length
        ? Object.values(rawErrors)
        : [apiResponse?.message || "Upload failed. Try again."];

      setUploadStatus((prev) => ({
        ...prev,
        [index]: {
          success: false,
          mediaId: null,
          previewUrl: null,
          errorMessages,
          errorMessagesRaw: rawErrors, // Needed for table rendering
        },
      }));
    }
  };

  const handleViewFile = async (mediaId, filename = "downloaded_file.xlsx") => {
    try {
      const blob = await PreviewFilePdf(mediaId);
      if (!blob) throw new Error("No file data returned");

      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading file", error);
    }
  };

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchStudentDetails();
    }
  }, [InstId]);

  const fetchStudentDetails = () => {
    getStudentDetails(InstId)
      .then((res) => {
        if (res) {
          const { studentData = [], alumniData = [] } = res;

          // Create uploads array with existing data
          const uploads = [
            {
              label: "Upload for Student",
              file: null, // Will be set below if data exists
              purpose: "STUDENT_SURVEY",
            },
            {
              label: "Upload for Alumni",
              file: null, // Will be set below if data exists
              purpose: "ALUMNI_SURVEY",
            },
          ];

          // Set uploadStatus based on fetched file data
          const newUploadStatus = {};

          // Handle student data
          if (studentData.length > 0) {
            const item = studentData[0];
            newUploadStatus[0] = {
              success: true,
              mediaId: item.fileId,
              previewUrl: item.previewUrl,
              errorMessages: [],
              errorMessagesRaw: {},
            };

            // Create a mock file object to represent the existing file
            // This allows the form to be re-submitted
            uploads[0].file = {
              name: `existing_student_file_${item.fileId}.xlsx`,
              type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
              size: 0, // Unknown size for existing files
              lastModified: Date.now(),
              // Mark this as an existing file so we don't try to upload it again
              isExisting: true,
              mediaId: item.fileId,
            };
          }

          // Handle alumni data
          if (alumniData.length > 0) {
            const item = alumniData[0];
            newUploadStatus[1] = {
              success: true,
              mediaId: item.fileId,
              previewUrl: item.previewUrl,
              errorMessages: [],
              errorMessagesRaw: {},
            };

            // Create a mock file object to represent the existing file
            uploads[1].file = {
              name: `existing_alumni_file_${item.fileId}.xlsx`,
              type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
              size: 0,
              lastModified: Date.now(),
              isExisting: true,
              mediaId: item.fileId,
            };
          }

          // Update Formik and upload status
          formik.setValues({ uploads });
          setUploadStatus(newUploadStatus);
        } else {
          // No existing data, reset to initial values
          formik.setValues(initialValues);
          setUploadStatus({});
        }
      })
      .catch((err) => {
        console.error(err);
        // Reset to initial values on error
        formik.setValues(initialValues);
        setUploadStatus({});
      });
  };

  const handleBack = () => {
    router.push(routes?.ISAR_AUTO_COLLEGE_QAF);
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
            {/* Student Downloads */}
            <Grid size={{ xs: 12 }}>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 600 }}
                gutterBottom
              >
                {t("Student File Downloads")}
              </Typography>
              <ButtonGroup
                orientation="horizontal"
                variant="contained"
                sx={{
                  flexWrap: "wrap",
                }}
              >
                {studentDownloads.map(
                  ({ label, filePath, fileName }, index) => (
                    <Button
                      key={`student-${index}`}
                      startIcon={<DownloadIcon />}
                      onClick={() => handleDownloadSample(filePath, fileName)}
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
                  )
                )}
              </ButtonGroup>
            </Grid>

            {/* Alumni Downloads */}
            <Grid size={{ xs: 12 }}>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 600 }}
                gutterBottom
              >
                {t("Alumni File Downloads")}
              </Typography>
              <ButtonGroup
                orientation="horizontal"
                variant="contained"
                sx={{
                  flexWrap: "wrap",
                }}
              >
                {alumniDownloads.map(({ label, filePath, fileName }, index) => (
                  <Button
                    key={`alumni-${index}`}
                    startIcon={<DownloadIcon />}
                    onClick={() => handleDownloadSample(filePath, fileName)}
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
                ))}
              </ButtonGroup>
            </Grid>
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

                      {!uploadStatus[index]?.success && (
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
                              inputRefs.current[index]?.click();
                            }}
                            InputProps={{
                              readOnly: true,
                              endAdornment: (
                                <InputAdornment position="end">
                                  <IconButton
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      if (upload.file) {
                                        handleFileUpload(index);
                                      }
                                    }}
                                    disabled={!upload.file}
                                  >
                                    <CloudUploadIcon />
                                  </IconButton>
                                </InputAdornment>
                              ),
                            }}
                            error={
                              !!formik.errors.uploads?.[index]?.file &&
                              formik.touched.uploads?.[index]?.file
                            }
                            helperText={
                              !uploadStatus[index]?.success &&
                              !uploadStatus[index]?.errorMessages?.length &&
                              upload.file
                                ? "Click the upload icon to upload the file"
                                : formik.touched.uploads?.[index]?.file &&
                                  formik.errors.uploads?.[index]?.file
                            }
                          />

                          {uploadStatus[index]?.errorMessages?.length > 0 && (
                            <Box mt={2}>
                              {/* Check if all keys in errorMessages come from numbered keys like '7', '12' */}
                              {uploadStatus[index].errorMessages.every((msg) =>
                                msg.startsWith("Not Valid:")
                              ) ? (
                                <Box
                                  sx={{
                                    maxHeight: 200,
                                    overflow: "auto",
                                    borderRadius: 1,
                                    border: "1px solid #ccc",
                                    mt: 1,
                                    borderColor: "red",
                                  }}
                                >
                                  <TableContainer
                                    component={Paper}
                                    variant="outlined"
                                  >
                                    <Table size="small">
                                      <TableHead>
                                        <TableRow>
                                          <TableCell>
                                            <strong>Row No</strong>
                                          </TableCell>
                                          <TableCell>
                                            <strong>Record ID</strong>
                                          </TableCell>
                                          <TableCell>
                                            <strong>Error</strong>
                                          </TableCell>
                                        </TableRow>
                                      </TableHead>
                                      <TableBody>
                                        {Object.entries(
                                          uploadStatus[index]
                                            .errorMessagesRaw || {}
                                        ).map(([rowNo, msg], i) => {
                                          const match = msg.match(
                                            /^Not Valid:\s*(.+?)\s*:\s*(.+)$/
                                          );
                                          const recordId = match?.[1] || "—";
                                          const errorMsg = match?.[2] || msg;
                                          return (
                                            <TableRow key={i}>
                                              <TableCell>{rowNo}</TableCell>
                                              <TableCell>{recordId}</TableCell>
                                              <TableCell>{errorMsg}</TableCell>
                                            </TableRow>
                                          );
                                        })}
                                      </TableBody>
                                    </Table>
                                  </TableContainer>
                                </Box>
                              ) : (
                                // Default fallback: simple text error list
                                uploadStatus[index].errorMessages.map(
                                  (err, i) => (
                                    <Typography
                                      key={i}
                                      variant="caption"
                                      color="error"
                                      display="block"
                                    >
                                      {err}
                                    </Typography>
                                  )
                                )
                              )}
                            </Box>
                          )}
                        </Grid>
                      )}

                      {/* Conditional rendering of buttons */}
                      {uploadStatus[index]?.success && (
                        <Grid size={{ xs: 12 }}>
                          <Box display="flex" gap={2}>
                            <Button
                              size="small"
                              variant="outlined"
                              startIcon={<VisibilityIcon />}
                              onClick={() =>
                                handleViewFile(uploadStatus[index]?.mediaId)
                              }
                            >
                              {t("View File")}
                            </Button>

                            <Button
                              size="small"
                              variant="text"
                              startIcon={<ClearIcon />}
                              color="error"
                              onClick={() => handleRemoveFile(index)}
                            >
                              {t("clear")}
                            </Button>
                          </Box>
                        </Grid>
                      )}
                    </Grid>
                  ))
                }
              </FieldArray>

              {/* Navigation Buttons */}
              <Box display="flex" justifyContent="flex-end" mt={3} gap={1}>
                <Button variant="outlined" onClick={handleBack}>
                  {t("Back")}
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  endIcon={<ArrowForwardIcon />}
                >
                  {t("Save & Next")}
                </Button>
              </Box>
            </form>
          </FormikProvider>
        </Paper>
      </Box>
    </Box>
  );
};

export default StudentDetailsATC;
