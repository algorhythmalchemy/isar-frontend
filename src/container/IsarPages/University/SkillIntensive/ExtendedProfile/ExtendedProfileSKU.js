import React, { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import AddIcon from "@mui/icons-material/Add";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { useFormik, FormikProvider } from "formik";
import { useRouter } from "next/router";

import GlobalNotesCard from "@/components/GlobalNotesCard";
import HelpTooltip from "@/components/InputFields/HelpTool";
import SupportingDocument from "@/components/InputFields/SuportingDocument";
import NaaCLoader from "@/components/NaaCLoader";
import useNotifier from "@/components/NotifierProvider/useNotifier";

import {
  initalValuesEPSKU,
  section1,
  section1SD,
  section2,
  section2SD,
  section3,
  section3SD,
  section4,
  section4SD,
  validationSchemaEPSKU,
} from "./dataSKU";
import {
  getExtendedProfile,
  submitExtendedProfile,
} from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE, LOCAL_YEAR_DATA } from "@/utils/constant";
import routes from "@/utils/routes";

const ExtendedProfileSKU = () => {
  const router = useRouter();
  const { notify } = useNotifier();
  const { userInfo, instituteData } = useAuth();
  const InstId = userInfo?.instituteId;
  const yearsData =
    instituteData?.eligibleAcademicYears?.length > 0
      ? instituteData?.eligibleAcademicYears
      : LOCAL_YEAR_DATA;

  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: initalValuesEPSKU,
    validationSchema: validationSchemaEPSKU,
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
            questionId: `opt-${values?.studentMediaId}`,
            previewUrl: values?.studentPreviewUrl,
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
            questionId: `opt-${values?.teacherMediaId}`,
            previewUrl: values?.teacherPreviewUrl,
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
            questionId: `opt-${values?.noRepeatTeacherMediaId}`,
            previewUrl: values?.noRepeatTeacherPreviewUrl,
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
            questionId: `opt-${file.mediaId}`,
            previewUrl: file.previewUrl,
          })),
      };
      handleSubmit(payload);
    },
  });

  const handleSubmit = (payload) => {
    setLoading(true);
    submitExtendedProfile(payload, InstId, API_VARIANT_TYPE?.SK_UNIVERSITY)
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
          router.push(routes?.ISAR_SK_UNIVERSITY_QAF);
        }
      })
      .catch((err) => {
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchExtendedProfile();
    }
  }, [InstId]);

  const fetchExtendedProfile = () => {
    setLoading(true);
    getExtendedProfile(InstId, API_VARIANT_TYPE?.SK_UNIVERSITY)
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
              res?.lastThreeYearStudentCountSupportingDocuments?.[0]?.purpose ||
              "",
            studentMediaId:
              res?.lastThreeYearStudentCountSupportingDocuments?.[0]?.fileId ||
              "",
            studentPreviewUrl:
              res?.lastThreeYearStudentCountSupportingDocuments?.[0]
                ?.previewUrl ?? "",

            lastThreeYearTeachersCountYear1:
              res?.lastThreeYearTeachersCountYear1,
            lastThreeYearTeachersCountYear2:
              res?.lastThreeYearTeachersCountYear2,
            lastThreeYearTeachersCountYear3:
              res?.lastThreeYearTeachersCountYear3,
            teacherFileDesc:
              res?.lastThreeYearTeachersCountSupportingDocuments?.[0]
                ?.purpose || "",
            teacherMediaId:
              res?.lastThreeYearTeachersCountSupportingDocuments?.[0]?.fileId ||
              "",
            teacherPreviewUrl:
              res?.lastThreeYearTeachersCountSupportingDocuments?.[0]
                ?.previewUrl ?? "",

            lastThreeYearTeachersWithoutRepeatCount:
              res?.lastThreeYearTeachersWithoutRepeatCount,
            noRepeatTeacherFileDesc:
              res
                ?.lastThreeYearTeachersWithoutRepeatCountSupportingDocuments?.[0]
                ?.purpose || "",
            noRepeatTeacherMediaId:
              res
                ?.lastThreeYearTeachersWithoutRepeatCountSupportingDocuments?.[0]
                ?.fileId || "",
            noRepeatTeacherPreviewUrl:
              res
                ?.lastThreeYearTeachersWithoutRepeatCountSupportingDocuments?.[0]
                ?.previewUrl ?? "",

            numberOfCoursesWithoutRepeatCount:
              res?.numberOfCoursesWithoutRepeatCount,
            noRepeatCourseFiles:
              res?.numberOfCoursesWithoutRepeatCountSupportingDocuments?.map(
                (file) => ({
                  description: file?.purpose || "",
                  mediaId: file?.fileId || "",
                  previewUrl: file?.previewUrl ?? "",
                  file: null,
                  fileName: file?.fileName || "",
                })
              ) || [
                {
                  description: "",
                  mediaId: "",
                  file: null,
                  fileName: "",
                  previewUrl: "",
                },
              ],
          });
        } else {
          formik.setValues(initalValuesEPSKU);
        }
      })
      .catch((err) => {
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleBack = () => {
    router.push(routes?.ISAR_SK_UNIVERSITY_EXECUTIVE_SUMMARY);
  };

  const noteItems = [
    "The ISAR has to be filled in an online format available on the NAAC portal.",
    "The QAF given below presents the Metrics for all the eleven Attributes.",
    <>
      {
        "For those Metrics wherever the formula is given, it must be noted that these are given merely to inform the HEIs about the manner in which data submitted will be calculated."
      }{" "}
      <Typography component="span" fontStyle="italic" display="inline">
        {
          "The actual online format seeks only data in a specified manner which will be processed digitally."
        }
      </Typography>
    </>,
    <>
      {"Metric wise score is also given."}{" "}
      <Typography component="div">
        {
          "The actual online format may change slightly from the QAF given in this Manual in order to be compatible with the IT design. Observe this carefully while filling up."
        }
      </Typography>
    </>,
  ];

  return (
    <Box p={2}>
      {loading && <NaaCLoader />}
      <FormikProvider value={formik}>
        <GlobalNotesCard
          noteHeading={"Extended Profile"}
          noteTitle={"Essential Note"}
          noteItems={noteItems}
        />
        <form onSubmit={formik.handleSubmit}>
          {/* Section 1 */}
          <Paper elevation={3} sx={{ p: 3, mb: 4, mt: 2 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              {
                "1. Number of students enrolled year-wise during the last three years"
              }
              <HelpTooltip
                title={
                  <ul>
                    {section1?.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                }
              />
            </Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 3 }}>{"Academic Years"}</Grid>
              {yearsData?.map((label) => (
                <Grid size={{ xs: 4, md: 3 }} key={label}>
                  <Typography variant="subtitle2">{label}</Typography>
                </Grid>
              ))}
              <Grid size={{ xs: 12, md: 3 }}>
                <Typography variant="subtitle2">
                  {"Number of students"}
                </Typography>
              </Grid>
              {[
                "lastThreeYearStudentsCountYear1",
                "lastThreeYearStudentsCountYear2",
                "lastThreeYearStudentsCountYear3",
              ].map((field) => (
                <Grid size={{ xs: 4, md: 3 }} key={field}>
                  <TextField
                    autoComplete="off"
                    fullWidth
                    size="small"
                    name={field}
                    value={formik.values[field]}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched[field] && Boolean(formik.errors[field])
                    }
                    // helperText={formik.touched[field] && formik.errors[field]}
                    helperText={
                      formik.touched[field] && formik.errors[field]
                        ? formik.errors[field]
                        : ""
                    }
                  />
                </Grid>
              ))}
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Typography variant="body1" gutterBottom>
                    {"Supporting Document"}
                  </Typography>
                  <HelpTooltip title={section1SD} />
                </Box>
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <SupportingDocument
                  QuestionId="student"
                  namePurpose="studentFileDesc"
                  namepreviewUrl="studentPreviewUrl"
                  nameFile="studentMediaId"
                />
              </Grid>
            </Grid>
          </Paper>

          {/* Section 2 */}
          <Paper elevation={3} sx={{ p: 3, mb: 4, mt: 2 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              {
                "2. Number of full-time teachers on rolls including Trainers/Instructors year-wise during the last three years"
              }
              <HelpTooltip
                title={
                  <ul>
                    {section2?.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                }
              />
            </Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 3 }}>{"Academic Years"}</Grid>
              {yearsData?.map((label) => (
                <Grid size={{ xs: 4, md: 3 }} key={label}>
                  <Typography variant="subtitle2">{label}</Typography>
                </Grid>
              ))}
              <Grid size={{ xs: 12, md: 3 }}>
                <Typography variant="subtitle2">
                  {"Number of full-time teachers"}
                </Typography>
              </Grid>
              {[
                "lastThreeYearTeachersCountYear1",
                "lastThreeYearTeachersCountYear2",
                "lastThreeYearTeachersCountYear3",
              ].map((field) => (
                <Grid size={{ xs: 4, md: 3 }} key={field}>
                  <TextField
                    autoComplete="off"
                    fullWidth
                    size="small"
                    name={field}
                    value={formik.values[field]}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched[field] && Boolean(formik.errors[field])
                    }
                    // helperText={formik.touched[field] && formik.errors[field]}
                    helperText={
                      formik.touched[field] && formik.errors[field]
                        ? formik.errors[field]
                        : ""
                    }
                  />
                </Grid>
              ))}
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Typography variant="body1" gutterBottom>
                    {"Supporting Document"}
                  </Typography>
                  <HelpTooltip title={section2SD} />
                </Box>
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <SupportingDocument
                  QuestionId="teacher"
                  namePurpose="teacherFileDesc"
                  namepreviewUrl="teacherPreviewUrl"
                  nameFile="teacherMediaId"
                />
              </Grid>
            </Grid>
          </Paper>

          {/* Section 3 */}
          <Paper elevation={3} sx={{ p: 3, mb: 4, mt: 2 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              {
                "3. Number of full-time teachers on rolls including Trainers/Instructors (without repeat count) during the last three years"
              }
              <HelpTooltip
                title={
                  <ul>
                    {section3?.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                }
              />
            </Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <TextField
                  autoComplete="off"
                  fullWidth
                  size="small"
                  placeholder={"Number of full-time teachers"}
                  name="lastThreeYearTeachersWithoutRepeatCount"
                  value={formik.values.lastThreeYearTeachersWithoutRepeatCount}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.lastThreeYearTeachersWithoutRepeatCount &&
                    Boolean(
                      formik.errors.lastThreeYearTeachersWithoutRepeatCount
                    )
                  }
                  // helperText={
                  //   formik.touched.lastThreeYearTeachersWithoutRepeatCount &&
                  //   formik.errors.lastThreeYearTeachersWithoutRepeatCount
                  // }
                  helperText={
                    formik.touched.lastThreeYearTeachersWithoutRepeatCount &&
                    formik.errors.lastThreeYearTeachersWithoutRepeatCount
                      ? formik.errors.lastThreeYearTeachersWithoutRepeatCount
                      : ""
                  }
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Typography variant="body1" gutterBottom>
                    {"Supporting Document"}
                  </Typography>
                  <HelpTooltip title={section3SD} />
                </Box>
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <SupportingDocument
                  QuestionId="noRepeatTeacher"
                  namePurpose="noRepeatTeacherFileDesc"
                  namepreviewUrl="noRepeatTeacherPreviewUrl"
                  nameFile="noRepeatTeacherMediaId"
                />
              </Grid>
            </Grid>
          </Paper>

          {/* Section 4 */}
          <Paper elevation={3} sx={{ p: 3, mb: 4, mt: 2 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              {
                "4. Number of courses (without repeat count) across all the programmes during the last three years."
              }
              <HelpTooltip
                title={
                  <ul>
                    {section4?.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                }
              />
            </Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <TextField
                  autoComplete="off"
                  fullWidth
                  size="small"
                  placeholder={"Number of courses"}
                  name="numberOfCoursesWithoutRepeatCount"
                  value={formik.values.numberOfCoursesWithoutRepeatCount}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.numberOfCoursesWithoutRepeatCount &&
                    Boolean(formik.errors.numberOfCoursesWithoutRepeatCount)
                  }
                  // helperText={
                  //   formik.touched.numberOfCoursesWithoutRepeatCount &&
                  //   formik.errors.numberOfCoursesWithoutRepeatCount
                  // }
                  helperText={
                    formik.touched.numberOfCoursesWithoutRepeatCount &&
                    formik.errors.numberOfCoursesWithoutRepeatCount
                      ? formik.errors.numberOfCoursesWithoutRepeatCount
                      : ""
                  }
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Typography variant="body1" gutterBottom>
                    {"Supporting Document"}
                  </Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {section4SD?.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                <Grid size={{ xs: 12, md: 4 }}>
                  {formik.values.noRepeatCourseFiles.map((_, idx) => (
                    <SupportingDocument
                      key={idx}
                      QuestionId={`course-${idx}`}
                      namePurpose={`noRepeatCourseFiles[${idx}].description`}
                      namepreviewUrl={`noRepeatCourseFiles[${idx}].previewUrl`}
                      nameFile={`noRepeatCourseFiles[${idx}].mediaId`}
                    />
                  ))}
                  <Button
                    startIcon={<AddIcon />}
                    onClick={() => {
                      if (formik.values.noRepeatCourseFiles.length < 5) {
                        formik.setFieldValue("noRepeatCourseFiles", [
                          ...formik.values.noRepeatCourseFiles,
                          { description: "", mediaId: "", file: null },
                        ]);
                      } else {
                        notify({
                          message: "You can upload a maximum of 5 files.",
                          variant: "warning",
                          anchorOrigin: {
                            vertical: "top",
                            horizontal: "right",
                          },
                        });
                      }
                    }}
                  >
                    {"Add Document"}
                  </Button>
                </Grid>
              </Grid>
            </Grid>
          </Paper>

          {/* Navigation Buttons */}
          <Box display="flex" justifyContent="flex-end" mt={3} gap={1}>
            <Button variant="outlined" onClick={handleBack}>
              {"Back"}
            </Button>
            <Button
              type="submit"
              variant="contained"
              endIcon={<ArrowForwardIcon />}
            >
              {"Save & Next"}
            </Button>
          </Box>
        </form>
      </FormikProvider>
    </Box>
  );
};

export default ExtendedProfileSKU;
