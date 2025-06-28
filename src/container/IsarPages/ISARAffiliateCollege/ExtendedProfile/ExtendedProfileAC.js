import React, { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import AddIcon from "@mui/icons-material/Add";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import UploadIcon from "@mui/icons-material/Upload";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useTranslation } from "react-i18next";
import GlobalNotesCard from "@/components/GlobalNotesCard";
import HelpTooltip from "@/components/InputFields/HelpTool";
import {
  section1,
  section1SD,
  section2,
  section2SD,
  section3,
  section3SD,
  section4,
  section4SD,
} from "./EPACText";
import { FILE_SIZE, SUPPORTED_FORMATS } from "@/utils/constant";

const validationSchema = Yup.object().shape({
  // Section 1: Max 5 digits
  studentYear1: Yup.number()
    .typeError("Year 1 must be a number")
    .required("Year 1 is required")
    .positive("Must be positive")
    .max(99999, "Cannot be more than 5 digits"),
  studentYear2: Yup.number()
    .typeError("Year 2 must be a number")
    .required("Year 2 is required")
    .positive("Must be positive")
    .max(99999, "Cannot be more than 5 digits"),
  studentYear3: Yup.number()
    .typeError("Year 3 must be a number")
    .required("Year 3 is required")
    .positive("Must be positive")
    .max(99999, "Cannot be more than 5 digits"),
  studentFileDesc: Yup.string().required("File description is required"),
  // studentFile: Yup.mixed()
  //   .required("Supporting document is required")
  //   .test("fileSize", "File too large (max 10MB)", (value) =>
  //     value ? value.size <= FILE_SIZE : false
  //   )
  //   .test("fileType", "Only PDF allowed", (value) =>
  //     value ? SUPPORTED_FORMATS.includes(value.type) : false
  //   ),

  // Section 2: Max 4 digits
  teacherYear1: Yup.number()
    .typeError("Year 1 must be a number")
    .required("Year 1 is required")
    .positive("Must be positive")
    .max(9999, "Cannot be more than 4 digits"),
  teacherYear2: Yup.number()
    .typeError("Year 2 must be a number")
    .required("Year 2 is required")
    .positive("Must be positive")
    .max(9999, "Cannot be more than 4 digits"),
  teacherYear3: Yup.number()
    .typeError("Year 3 must be a number")
    .required("Year 3 is required")
    .positive("Must be positive")
    .max(9999, "Cannot be more than 4 digits"),
  teacherFileDesc: Yup.string().required("File description is required"),
  // teacherFile: Yup.mixed()
  //   .required("Supporting document is required")
  //   .test("fileSize", "File too large (max 10MB)", (value) =>
  //     value ? value.size <= FILE_SIZE : false
  //   )
  //   .test("fileType", "Only PDF allowed", (value) =>
  //     value ? SUPPORTED_FORMATS.includes(value.type) : false
  //   ),

  // Section 3: Max 4 digits
  noRepeatTeacher: Yup.number()
    .typeError("Teacher count must be a number")
    .required("Number of full-time teachers is required")
    .positive("Must be positive")
    .max(9999, "Cannot be more than 4 digits"),
  noRepeatTeacherFileDesc: Yup.string().required(
    "File description is required"
  ),
  // noRepeatTeacherFile: Yup.mixed()
  //   .required("Supporting document is required")
  //   .test("fileSize", "File too large (max 10MB)", (value) =>
  //     value ? value.size <= FILE_SIZE : false
  //   )
  //   .test("fileType", "Only PDF allowed", (value) =>
  //     value ? SUPPORTED_FORMATS.includes(value.type) : false
  //   ),

  // Section 4: Max 5 digits
  //   noRepeatCourse: Yup.number()
  //     .typeError("Course count must be a number")
  //     .required("Number of courses is required")
  //     .positive("Must be positive")
  //     .max(99999, "Cannot be more than 5 digits"),
  //   noRepeatCourseFileDesc: Yup.string().required("File description is required"),
  //   noRepeatCourseFile: Yup.mixed()
  //     .required("Supporting document is required")
  //     .test("fileSize", "File too large (max 10MB)", (value) =>
  //       value ? value.size <= FILE_SIZE : false
  //     )
  //     .test("fileType", "Only PDF allowed", (value) =>
  //       value ? SUPPORTED_FORMATS.includes(value.type) : false
  //     ),
});

const ExtendedProfileAC = () => {
  const [submittedData, setSubmittedData] = useState(null);
  const { t } = useTranslation();

  const formik = useFormik({
    initialValues: {
      studentYear1: "",
      studentYear2: "",
      studentYear3: "",
      studentFileDesc: "",
      // studentFile: null,

      teacherYear1: "",
      teacherYear2: "",
      teacherYear3: "",
      teacherFileDesc: "",
      // teacherFile: null,

      noRepeatTeacher: "",
      noRepeatTeacherFileDesc: "",
      // noRepeatTeacherFile: null,

      //   noRepeatCourse: "",
      //   noRepeatCourseFileDesc: "",
      //   noRepeatCourseFile: null,
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Form Data:", values);
      alert("Form submitted successfully!");
      setSubmittedData(values);
    },
  });

  const getFieldProps = (name) => ({
    name,
    value: formik.values[name],
    onChange: formik.handleChange,
    onBlur: formik.handleBlur,
    error: formik.touched[name] && Boolean(formik.errors[name]),
    helperText: formik.touched[name] && formik.errors[name],
  });

  return (
    <Box p={2}>
      <GlobalNotesCard noteHeading="Executive Profile" />
      <form onSubmit={formik.handleSubmit}>
        {/* Section 1 */}
        <Paper elevation={3} sx={{ p: 3, mb: 4, mt: 2 }}>
          <Typography variant="h6" fontWeight="bold" mb={2}>
            1. Number of students on roll year-wise during the last three years{" "}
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
            <Grid size={{ xs: 12, md: 3 }}>Academic Years</Grid>
            {["Year-1", "Year-2", "Year-3"].map((label, idx) => (
              <Grid size={{ xs: 4, md: 3 }} key={label}>
                <Typography variant="subtitle2">{label}</Typography>
              </Grid>
            ))}
            <Grid size={{ xs: 12, md: 3 }}>
              <Typography variant="subtitle2">Number of students</Typography>
            </Grid>
            {["studentYear1", "studentYear2", "studentYear3"].map((field) => (
              <Grid size={{ xs: 4, md: 3 }} key={field}>
                <TextField fullWidth size="small" {...getFieldProps(field)} />
              </Grid>
            ))}

            {/* File Upload */}
            <Grid size={{ xs: 12 }} mt={2}>
              <Typography variant="subtitle2">
                Supporting Document <HelpTooltip title={t(section1SD)} />
              </Typography>
              <Grid container spacing={2} mt={1}>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="File Description"
                    {...getFieldProps("studentFileDesc")}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <Button
                    variant="outlined"
                    fullWidth
                    component="label"
                    startIcon={<UploadIcon />}
                  >
                    Choose a file
                    <input type="file" hidden />
                    {/* <input
                      type="file"
                      hidden
                      onChange={(event) =>
                        formik.setFieldValue(
                          "studentFile",
                          event.currentTarget.files[0]
                        )
                      }
                    /> */}
                  </Button>
                  <Typography variant="caption" color="error">
                    (Max. 10MB)
                  </Typography>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Paper>

        {/* Section 2 */}
        <Paper elevation={3} sx={{ p: 3, mb: 4, mt: 2 }}>
          <Typography variant="h6" fontWeight="bold" mb={2}>
            2. Number of full-time teachers on roll year-wise during the last
            three years{" "}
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
            <Grid size={{ xs: 12, md: 3 }}>Academic Years</Grid>
            {["Year-1", "Year-2", "Year-3"].map((label) => (
              <Grid size={{ xs: 4, md: 3 }} key={label}>
                <Typography variant="subtitle2">{label}</Typography>
              </Grid>
            ))}
            <Grid size={{ xs: 12, md: 3 }}>
              <Typography variant="subtitle2">
                Number of full-time teachers
              </Typography>
            </Grid>
            {["teacherYear1", "teacherYear2", "teacherYear3"].map((field) => (
              <Grid size={{ xs: 4, md: 3 }} key={field}>
                <TextField fullWidth size="small" {...getFieldProps(field)} />
              </Grid>
            ))}

            <Grid size={{ xs: 12 }} mt={2}>
              <Typography variant="subtitle2">
                Supporting Document <HelpTooltip title={t(section2SD)} />
              </Typography>
              <Grid container spacing={2} mt={1}>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="File Description"
                    {...getFieldProps("teacherFileDesc")}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <Button
                    variant="outlined"
                    fullWidth
                    component="label"
                    startIcon={<UploadIcon />}
                  >
                    Choose a file
                    <input type="file" hidden />
                    {/* <input
                      type="file"
                      hidden
                      onChange={(event) =>
                        formik.setFieldValue(
                          "teacherFile",
                          event.currentTarget.files[0]
                        )
                      }
                    /> */}
                  </Button>
                  <Typography variant="caption" color="error">
                    (Max. 10MB)
                  </Typography>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Paper>

        {/* Section 3 */}
        <Paper elevation={3} sx={{ p: 3, mb: 4, mt: 2 }}>
          <Typography variant="h6" fontWeight="bold" mb={2}>
            3. Number of full-time teachers on roll (without repeat count)
            during the last three years{" "}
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
                {...getFieldProps("noRepeatTeacher")}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Typography variant="subtitle2" mt={2}>
                Supporting Document <HelpTooltip title={t(section3SD)} />
              </Typography>

              <Grid container spacing={2} mt={1}>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="File Description"
                    {...getFieldProps("noRepeatTeacherFileDesc")}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <Button
                    variant="outlined"
                    fullWidth
                    component="label"
                    startIcon={<UploadIcon />}
                  >
                    Choose a file
                    <input type="file" hidden />
                    {/* <input
                      type="file"
                      hidden
                      onChange={(event) =>
                        formik.setFieldValue(
                          "noRepeatTeacherFile",
                          event.currentTarget.files[0]
                        )
                      }
                    /> */}
                  </Button>
                  <Typography variant="caption" color="error">
                    (Max. 10MB)
                  </Typography>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Paper>

        {/* Section 4 */}
        {/* <Paper elevation={3} sx={{ p: 3, mb: 4, mt: 2 }}>
          <Typography variant="h6" fontWeight="bold" mb={2}>
            4. Number of courses (without repeat count) across all the
            programmes during the last three years.{" "}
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

          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Number of courses"
                {...getFieldProps("noRepeatCourse")}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Typography variant="subtitle2" mt={2}>
                Supporting Document{" "}
                <HelpTooltip
                  title={
                    <ul>
                      {section4SD?.map((item, index) => (
                        <li key={index}>{t(item)}</li>
                      ))}
                    </ul>
                  }
                />
              </Typography>

              <Grid container spacing={2} mt={1}>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="File Description"
                    {...getFieldProps("noRepeatCourseFileDesc")}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <Box display="flex">
                    <Button
                      variant="outlined"
                      component="label"
                      startIcon={<UploadIcon />}
                      fullWidth
                    >
                      Choose a file
                      <input type="file" hidden />
                      <input
                        type="file"
                        hidden
                        onChange={(event) =>
                          formik.setFieldValue(
                            "boRepeatCourseFile",
                            event.currentTarget.files[0]
                          )
                        }
                      />
                    </Button>
                    <IconButton color="primary" sx={{ ml: 1 }}>
                      <AddIcon />
                    </IconButton>
                  </Box>
                  <Typography variant="caption" color="error">
                    (Max. 10MB)
                  </Typography>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Paper> */}

        {/* Navigation Buttons */}
        <Box display="flex" justifyContent="flex-end" mt={3} gap={1}>
          <Button variant="outlined">{t("Back")}</Button>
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
      {submittedData && (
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
      )}
    </Box>
  );
};

export default ExtendedProfileAC;
