import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import UploadIcon from "@mui/icons-material/Upload";
import { useFormik } from "formik";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/router";
import GlobalNotesCard from "@/components/GlobalNotesCard";
import HelpTooltip from "@/components/InputFields/HelpTool";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import {
  initalValuesEPU,
  section1,
  section1SD,
  section2,
  section2SD,
  section3,
  section3SD,
  section4,
  section4SD,
  validationSchemaEPU,
} from "./epuConstant";
import {
  getExtendedProfile,
  submitExtendedProfile,
  uploadFile,
} from "../ISARUniversityAPIServices";
import routes from "@/utils/routes";

const ExtendedProfileU = () => {
  // const [submittedData, setSubmittedData] = useState(null);
  const { t } = useTranslation();
  const router = useRouter();
  const { notify } = useNotifier();

  const formik = useFormik({
    initialValues: initalValuesEPU,
    validationSchema: validationSchemaEPU,
    onSubmit: (values) => {
      const payload = {
        lastThreeYearStudentsCountYear1: Number(
          values?.lastThreeYearStudentsCountYear1
        ),
        lastThreeYearStudentsCountYear2: Number(
          values?.lastThreeYearStudentsCountYear2
        ),
        lastThreeYearStudentsCountYear3: Number(
          values?.lastThreeYearStudentsCountYear3
        ),
        sd_lastThreeYearStudentsCount: [
          {
            purpose: values?.studentFileDesc,
            fileId: values?.studentMediaId,
            optionId: `opt-${values?.studentMediaId}`,
          },
        ],
        lastThreeYearTeachersCountYear1: Number(
          values?.lastThreeYearTeachersCountYear1
        ),
        lastThreeYearTeachersCountYear2: Number(
          values?.lastThreeYearTeachersCountYear2
        ),
        lastThreeYearTeachersCountYear3: Number(
          values?.lastThreeYearTeachersCountYear3
        ),
        sd_lastThreeYearTeachersCount: [
          {
            purpose: values?.teacherFileDesc,
            fileId: values?.teacherMediaId,
            optionId: `opt-${values?.teacherMediaId}`,
          },
        ],
        lastThreeYearTeachersWithoutRepeatCount: Number(
          values?.lastThreeYearTeachersWithoutRepeatCount
        ),
        sd_lastThreeYearTeachersWithoutRepeatCount: [
          {
            purpose: values?.noRepeatTeacherFileDesc,
            fileId: values?.noRepeatTeacherMediaId,
            optionId: `opt-${values?.noRepeatTeacherMediaId}`,
          },
        ],
        numberOfCoursesWithoutRepeatCount: Number(
          values?.numberOfCoursesWithoutRepeatCount
        ),
        sd_numberOfCoursesWithoutRepeatCount: values?.noRepeatCourseFiles
          .filter((file) => file.mediaId && file.description)
          .map((file) => ({
            purpose: file.description,
            fileId: file.mediaId,
            optionId: `opt-${file.mediaId}`,
          })),
      };
      // setSubmittedData(payload);
      handleSubmit(payload);
    },
  });

  const handleSubmit = (payload) => {
    submitExtendedProfile(payload)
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
          router.push(routes.ISARQAF);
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

  useEffect(() => {
    fetchExtendedProfile();
  }, []);

  const fetchExtendedProfile = () => {
    getExtendedProfile()
      .then((res) => {
        if (res) {
          formik.setValues({
            lastThreeYearStudentsCountYear1:
              res?.lastThreeYearStudentsCountYear1,
            lastThreeYearStudentsCountYear2:
              res?.lastThreeYearStudentsCountYear2,
            lastThreeYearStudentsCountYear3:
              res?.lastThreeYearStudentsCountYear3,
            studentFileDesc:
              res?.lastThreeYearStudentCountSupportingDocuments[0]?.purpose,
            studentMediaId:
              res?.lastThreeYearStudentCountSupportingDocuments[0]?.fileId,
            lastThreeYearTeachersCountYear1:
              res?.lastThreeYearTeachersCountYear1,
            lastThreeYearTeachersCountYear2:
              res?.lastThreeYearTeachersCountYear2,
            lastThreeYearTeachersCountYear3:
              res?.lastThreeYearTeachersCountYear3,
            teacherFileDesc:
              res?.lastThreeYearTeachersCountSupportingDocuments[0]?.purpose,
            teacherMediaId:
              res?.lastThreeYearTeachersCountSupportingDocuments[0]?.fileId,
            lastThreeYearTeachersWithoutRepeatCount:
              res?.lastThreeYearTeachersWithoutRepeatCount,
            noRepeatTeacherFileDesc:
              res?.lastThreeYearTeachersWithoutRepeatCountSupportingDocuments[0]
                ?.purpose,
            noRepeatTeacherMediaId:
              res?.lastThreeYearTeachersWithoutRepeatCountSupportingDocuments[0]
                ?.fileId,
            numberOfCoursesWithoutRepeatCount:
              res?.numberOfCoursesWithoutRepeatCount,
            noRepeatCourseFiles:
              res?.numberOfCoursesWithoutRepeatCountSupportingDocuments.map(
                (file) => ({
                  description: file?.purpose,
                  mediaId: file?.fileId,
                  file: null,
                  fileName: file?.fileName || "",
                })
              ),
          });
        } else {
          formik.setValues({
            lastThreeYearStudentsCountYear1: "",
            lastThreeYearStudentsCountYear2: "",
            lastThreeYearStudentsCountYear3: "",
            studentFileDesc: "",
            studentMediaId: "",
            lastThreeYearTeachersCountYear1: "",
            lastThreeYearTeachersCountYear2: "",
            lastThreeYearTeachersCountYear3: "",
            teacherFileDesc: "",
            teacherMediaId: "",
            lastThreeYearTeachersWithoutRepeatCount: "",
            noRepeatTeacherFileDesc: "",
            noRepeatTeacherMediaId: "",
            numberOfCoursesWithoutRepeatCount: "",
            noRepeatCourseFiles: [{ description: "", mediaId: "", file: null }],
          });
        }
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {});
  };

  const getFieldProps = (name) => ({
    name,
    value: formik.values[name],
    onChange: formik.handleChange,
    onBlur: formik.handleBlur,
    error: formik.touched[name] && Boolean(formik.errors[name]),
    helperText: formik.touched[name] && formik.errors[name],
  });

  // Add new file entry to array
  const addFileEntry = (arrayName) => {
    const currentArray = formik.values[arrayName];
    if (currentArray.length >= 5) {
      notify({
        message: "You can upload a maximum of 5 files.",
        variant: "warning",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
      return;
    }
    formik.setFieldValue(arrayName, [
      ...currentArray,
      { description: "", mediaId: "", file: null, fileName: "" },
    ]);
  };

  // Remove file entry from array
  const removeFileEntry = (arrayName, index) => {
    const currentArray = formik.values[arrayName];
    if (currentArray.length > 1) {
      const newArray = currentArray.filter((_, i) => i !== index);
      formik.setFieldValue(arrayName, newArray);
    }
  };

  // Handle file change for single files (sections 1, 2, 3)
  const handleSingleFileChange = async (
    event,
    mediaIdField,
    descField,
    fileNameField
  ) => {
    const file = event.target.files[0];
    if (!file) return;
    // Validate file type
    if (file.type !== "application/pdf") {
      formik.setFieldValue(mediaIdField, "");
      formik.setFieldError(mediaIdField, "Only PDF files are allowed");
      notify({
        message: "Only PDF files are allowed",
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
      return;
    }
    // Validate file size
    if (file.size > 5 * 1024 * 1024) {
      formik.setFieldValue(mediaIdField, "");
      formik.setFieldError(mediaIdField, "File size should not exceed 5MB");
      notify({
        message: "File size should not exceed 5MB",
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
      return;
    }
    // Save file name to Formik if applicable
    if (fileNameField) {
      formik.setFieldValue(fileNameField, file.name);
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("mediaPurpose", formik.values[descField] || "general");

    try {
      const res = await uploadFile(formData);
      if (res?.data?.mediaId) {
        formik.setFieldValue(mediaIdField, res.data.mediaId);
        notify({
          message: res.message || "File uploaded successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
      }
    } catch (error) {
      event.target.value = "";
      notify({
        message:
          error?.response?.data?.error ||
          error?.message ||
          "File upload failed",
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    }
  };

  // Handle description change for array items
  const handleDescriptionChange = (arrayName, index, value) => {
    const currentArray = formik.values[arrayName];
    const updatedArray = [...currentArray];
    updatedArray[index] = { ...updatedArray[index], description: value };
    formik.setFieldValue(arrayName, updatedArray);
  };

  // Get error for array field
  const getArrayFieldError = (arrayName, index, fieldName) => {
    const errors = formik.errors[arrayName];
    const touched = formik.touched[arrayName];
    return touched?.[index]?.[fieldName] && errors?.[index]?.[fieldName];
  };

  // Render file upload section
  const renderFileUploadSection = (arrayName, sectionTitle, helpText) => (
    <Grid size={{ xs: 12 }} mt={2}>
      <Typography variant="subtitle2">
        {t("Supporting Document")} <HelpTooltip title={helpText} />
      </Typography>
      {formik.values[arrayName].map((fileEntry, index) => (
        <Grid container spacing={2} mt={1} key={index}>
          <Grid size={{ xs: 12, sm: 5, md: 4 }}>
            <TextField
              fullWidth
              size="small"
              placeholder={t("File Description")}
              value={fileEntry.description}
              onChange={(e) =>
                handleDescriptionChange(arrayName, index, e.target.value)
              }
              error={Boolean(
                getArrayFieldError(arrayName, index, "description")
              )}
              helperText={getArrayFieldError(arrayName, index, "description")}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 5, md: 4 }}>
            <TextField
              fullWidth
              size="small"
              placeholder={t("Upload File")}
              value={fileEntry.fileName || ""}
              slotProps={{
                readOnly: true,
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        component="label"
                        sx={{ pointerEvents: "auto" }}
                        title="select file to upload"
                      >
                        <UploadIcon />
                        <input
                          type="file"
                          hidden
                          onChange={(e) => {
                            const file = e.target.files[0];
                            if (!file) return;
                            const updatedArray = [...formik.values[arrayName]];
                            // Validate file type
                            if (file.type !== "application/pdf") {
                              notify({
                                message: "Only PDF files are allowed",
                                variant: "error",
                                anchorOrigin: {
                                  vertical: "top",
                                  horizontal: "right",
                                },
                              });
                              updatedArray[index].fileName = "";
                              updatedArray[index].mediaId = "";
                              updatedArray[index].file = null;
                              formik.setFieldValue(arrayName, updatedArray);
                              return;
                            }
                            // Validate file size (5MB = 5 * 1024 * 1024 bytes)
                            if (file.size > 5 * 1024 * 1024) {
                              notify({
                                message: "File size should not exceed 5MB",
                                variant: "error",
                                anchorOrigin: {
                                  vertical: "top",
                                  horizontal: "right",
                                },
                              });
                              updatedArray[index].fileName = "";
                              updatedArray[index].mediaId = "";
                              updatedArray[index].file = null;
                              formik.setFieldValue(arrayName, updatedArray);
                              return;
                            }
                            // Update local state
                            updatedArray[index].fileName = file.name;
                            updatedArray[index].file = file;
                            formik.setFieldValue(arrayName, updatedArray);
                            // Proceed with upload
                            const formData = new FormData();
                            formData.append("file", file);
                            formData.append(
                              "mediaPurpose",
                              updatedArray[index].description || "general"
                            );
                            uploadFile(formData)
                              .then((res) => {
                                if (res?.data?.mediaId) {
                                  updatedArray[index].mediaId =
                                    res.data.mediaId;
                                  formik.setFieldValue(arrayName, updatedArray);
                                  notify({
                                    message:
                                      res.message ||
                                      "File uploaded successfully",
                                    variant: "success",
                                    anchorOrigin: {
                                      vertical: "top",
                                      horizontal: "right",
                                    },
                                  });
                                }
                              })
                              .catch((error) => {
                                notify({
                                  message:
                                    error?.response?.data?.error ||
                                    error?.message ||
                                    "File upload failed",
                                  variant: "error",
                                  anchorOrigin: {
                                    vertical: "top",
                                    horizontal: "right",
                                  },
                                });
                              });
                          }}
                        />
                      </IconButton>
                    </InputAdornment>
                  ),
                  style: { pointerEvents: "none" },
                },
              }}
              error={Boolean(getArrayFieldError(arrayName, index, "mediaId"))}
              helperText={getArrayFieldError(arrayName, index, "mediaId")}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 2, md: 4 }}>
            <Box display="flex">
              <IconButton
                color="primary"
                onClick={() => addFileEntry(arrayName)}
                title="Add another file"
                disabled={formik.values[arrayName].length >= 5}
              >
                <AddIcon />
              </IconButton>
              {formik.values[arrayName].length > 1 && (
                <IconButton
                  color="error"
                  onClick={() => removeFileEntry(arrayName, index)}
                  title="Remove this file"
                >
                  <DeleteIcon />
                </IconButton>
              )}
            </Box>
          </Grid>
        </Grid>
      ))}
    </Grid>
  );

  const handleBack = () => {
    router.push(routes.isarUniversityExtendedSummary);
  };

  return (
    <Box p={2}>
      <GlobalNotesCard noteHeading="Extended Profile" />
      <form onSubmit={formik.handleSubmit}>
        {/* Section 1 */}
        <Paper elevation={3} sx={{ p: 3, mb: 4, mt: 2 }}>
          <Typography variant="h6" fontWeight="bold" mb={2}>
            {t(
              "1. Number of students on roll year-wise during the last three years"
            )}
            <HelpTooltip
              title={
                <ul>
                  {section1?.map((item, index) => (
                    <li key={index}>{t(item)}</li>
                  ))}
                </ul>
              }
            />
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 3 }}>{t("Academic Years")}</Grid>
            {["Year-1", "Year-2", "Year-3"].map((label, idx) => (
              <Grid size={{ xs: 4, md: 3 }} key={label}>
                <Typography variant="subtitle2">{t(label)}</Typography>
              </Grid>
            ))}
            <Grid size={{ xs: 12, md: 3 }}>
              <Typography variant="subtitle2">
                {t("Number of students")}
              </Typography>
            </Grid>
            {[
              "lastThreeYearStudentsCountYear1",
              "lastThreeYearStudentsCountYear2",
              "lastThreeYearStudentsCountYear3",
            ].map((field) => (
              <Grid size={{ xs: 4, md: 3 }} key={field}>
                <TextField fullWidth size="small" {...getFieldProps(field)} />
              </Grid>
            ))}

            {/* File Upload */}
            <Grid size={{ xs: 12 }} mt={2}>
              <Typography variant="subtitle2">
                {t("Supporting Document")} <HelpTooltip title={t(section1SD)} />
              </Typography>
              <Grid container spacing={2} mt={1}>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder={t("File Description")}
                    {...getFieldProps("studentFileDesc")}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder={t("Upload File")}
                    value={formik.values.selectedStudentFileName || ""}
                    slotProps={{
                      readOnly: true,
                      input: {
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              component="label"
                              sx={{ pointerEvents: "auto" }}
                              title="select file to upload"
                            >
                              <UploadIcon />
                              <input
                                type="file"
                                hidden
                                onChange={(e) => {
                                  const file = e.target.files[0];
                                  if (!file) return;
                                  formik.setFieldValue(
                                    "selectedStudentFileName",
                                    file.name
                                  );
                                  handleSingleFileChange(
                                    e,
                                    "studentMediaId",
                                    "studentFileDesc",
                                    "selectedStudentFileName"
                                  );
                                }}
                              />
                            </IconButton>
                          </InputAdornment>
                        ),
                        style: { pointerEvents: "none" },
                      },
                    }}
                    error={
                      formik.touched.studentMediaId &&
                      Boolean(formik.errors.studentMediaId)
                    }
                    helperText={
                      formik.touched.studentMediaId &&
                      formik.errors.studentMediaId
                    }
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Paper>

        {/* Section 2 */}
        <Paper elevation={3} sx={{ p: 3, mb: 4, mt: 2 }}>
          <Typography variant="h6" fontWeight="bold" mb={2}>
            {t(
              "2. Number of full-time teachers on rolls year-wise during the last three years"
            )}
            <HelpTooltip
              title={
                <ul>
                  {section2?.map((item, index) => (
                    <li key={index}>{t(item)}</li>
                  ))}
                </ul>
              }
            />
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 3 }}>{t("Academic Years")}</Grid>
            {["Year-1", "Year-2", "Year-3"].map((label) => (
              <Grid size={{ xs: 4, md: 3 }} key={label}>
                <Typography variant="subtitle2">{t(label)}</Typography>
              </Grid>
            ))}
            <Grid size={{ xs: 12, md: 3 }}>
              <Typography variant="subtitle2">
                {t("Number of full-time teachers")}
              </Typography>
            </Grid>
            {[
              "lastThreeYearTeachersCountYear1",
              "lastThreeYearTeachersCountYear2",
              "lastThreeYearTeachersCountYear3",
            ].map((field) => (
              <Grid size={{ xs: 4, md: 3 }} key={field}>
                <TextField fullWidth size="small" {...getFieldProps(field)} />
              </Grid>
            ))}

            {/* File Upload */}
            <Grid size={{ xs: 12 }} mt={2}>
              <Typography variant="subtitle2">
                {t("Supporting Document")} <HelpTooltip title={t(section2SD)} />
              </Typography>
              <Grid container spacing={2} mt={1}>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder={t("File Description")}
                    {...getFieldProps("teacherFileDesc")}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder={t("Upload File")}
                    value={formik.values.selectedTeacherFileName || ""}
                    slotProps={{
                      readOnly: true,
                      input: {
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              component="label"
                              sx={{ pointerEvents: "auto" }}
                              title="select file to upload"
                            >
                              <UploadIcon />
                              <input
                                type="file"
                                hidden
                                onChange={(e) => {
                                  const file = e.target.files[0];
                                  if (!file) return;
                                  formik.setFieldValue(
                                    "selectedTeacherFileName",
                                    file.name
                                  );
                                  handleSingleFileChange(
                                    e,
                                    "teacherMediaId",
                                    "teacherFileDesc",
                                    "selectedTeacherFileName"
                                  );
                                }}
                              />
                            </IconButton>
                          </InputAdornment>
                        ),
                        style: { pointerEvents: "none" },
                      },
                    }}
                    error={
                      formik.touched.teacherMediaId &&
                      Boolean(formik.errors.teacherMediaId)
                    }
                    helperText={
                      formik.touched.teacherMediaId &&
                      formik.errors.teacherMediaId
                    }
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Paper>

        {/* Section 3 */}
        <Paper elevation={3} sx={{ p: 3, mb: 4, mt: 2 }}>
          <Typography variant="h6" fontWeight="bold" mb={2}>
            {t(
              "3. Number of full-time teachers on rolls (without repeat count) during the last three years"
            )}
            <HelpTooltip
              title={
                <ul>
                  {section3?.map((item, index) => (
                    <li key={index}>{t(item)}</li>
                  ))}
                </ul>
              }
            />
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Number of full-time teachers"
                {...getFieldProps("lastThreeYearTeachersWithoutRepeatCount")}
              />
            </Grid>

            {/* File Upload */}
            <Grid size={{ xs: 12 }}>
              <Typography variant="subtitle2" mt={2}>
                {t("Supporting Document")} <HelpTooltip title={t(section3SD)} />
              </Typography>
              <Grid container spacing={2} mt={1}>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder={t("File Description")}
                    {...getFieldProps("noRepeatTeacherFileDesc")}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder={t("Upload File")}
                    value={formik.values.selectedNoRepeatTeacherFileName || ""}
                    slotProps={{
                      readOnly: true,
                      input: {
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              component="label"
                              sx={{ pointerEvents: "auto" }}
                              title="select file to upload"
                            >
                              <UploadIcon />
                              <input
                                type="file"
                                hidden
                                onChange={(e) => {
                                  const file = e.target.files[0];
                                  if (!file) return;
                                  formik.setFieldValue(
                                    "selectedNoRepeatTeacherFileName",
                                    file.name
                                  );
                                  handleSingleFileChange(
                                    e,
                                    "noRepeatTeacherMediaId",
                                    "noRepeatTeacherFileDesc",
                                    "selectedNoRepeatTeacherFileName"
                                  );
                                }}
                              />
                            </IconButton>
                          </InputAdornment>
                        ),
                        style: { pointerEvents: "none" },
                      },
                    }}
                    error={
                      formik.touched.noRepeatTeacherMediaId &&
                      Boolean(formik.errors.noRepeatTeacherMediaId)
                    }
                    helperText={
                      formik.touched.noRepeatTeacherMediaId &&
                      formik.errors.noRepeatTeacherMediaId
                    }
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Paper>

        {/* Section 4 */}
        <Paper elevation={3} sx={{ p: 3, mb: 4, mt: 2 }}>
          <Typography variant="h6" fontWeight="bold" mb={2}>
            {t(
              "4. Number of courses (without repeat count) across all the programmes during the last three years."
            )}
            <HelpTooltip
              title={
                <ul>
                  {section4?.map((item, index) => (
                    <li key={index}>{t(item)}</li>
                  ))}
                </ul>
              }
            />
          </Typography>

          {/* File Upload */}
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <TextField
                fullWidth
                size="small"
                placeholder={t("Number of courses")}
                {...getFieldProps("numberOfCoursesWithoutRepeatCount")}
              />
            </Grid>
            {renderFileUploadSection(
              "noRepeatCourseFiles",
              "Course Documents",
              <ul>
                {section4SD?.map((item, index) => (
                  <li key={index}>{t(item)}</li>
                ))}
              </ul>
            )}
          </Grid>
        </Paper>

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

      {/* 🔽 JSON Preview Output */}
      {/* {submittedData && (
        <Box mt={4}>
          <Typography variant="h6">Submitted JSON:</Typography>
          <pre
            style={{
              background: "#1e1e1e",
              color: "#f1f1f1",
              padding: "16px",
              borderRadius: "8px",
              overflow: "auto",
              maxHeight: "400px",
            }}
          >
            {JSON.stringify(submittedData, null, 2)}
          </pre>
        </Box>
      )} */}
    </Box>
  );
};

export default ExtendedProfileU;
