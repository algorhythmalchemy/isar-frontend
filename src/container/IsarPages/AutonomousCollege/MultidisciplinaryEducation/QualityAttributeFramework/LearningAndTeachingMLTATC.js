import React, { useEffect } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import FormControl from "@mui/material/FormControl";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import { useField, useFormikContext } from "formik";

import AutoFieldText from "@/components/InputFields/AutoFieldText";
import FinancialYearField from "@/components/InputFields/FincialYearField";
import GlobalTemplateDownload from "@/components/GlobalTemplateDownload/GlobalTemplateDownload";
import HelpTooltip from "@/components/InputFields/HelpTool";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import useNotifier from "@/components/NotifierProvider/useNotifier";

import { getLearningTeaching } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";

const LearningAndTeachingMLTATC = ({ setCountValue }) => {
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;
  const { notify } = useNotifier();

  const { values, setFieldValue } = useFormikContext();

  const [form5Strategy, errorForm5Strategy] = useField("form5Strategy");
  const [form5OtherStrategyDetails, errorOtherStrategyDetails] = useField(
    "OtherStrategyDetails"
  );
  // const [form5OtherStrategyFile, errorOtherStrategyFile] = useField(
  //   "OtherStrategyDetails"
  // );

  // const [form5OtherStrategyOptions, errorOtherStrategyOptions] = useField(
  //   "OtherStrategyDetails"
  // );

  // const [form5OtherComponentDetails, errorOtherComponentDetails] = useField(
  //   "form5OtherComponentDetails"
  // );
  // const [form5OtherComponentFile, errorOtherComponentFile] = useField(
  //   "form5OtherComponentFile"
  // );

  // const [form5OtherComponentDetailsOptions, errorOtherComponentDetailsOptions] =
  //   useField("form5OtherComponentDetailsOptions");

  const [form5EffectiveUses, errorForm5EffectiveUses] =
    useField("form5EffectiveUses");
  const [form5IndustryAcademiaLinkage, errorform5IndustryAcademiaLinkage] =
    useField("form5IndustryAcademiaLinkage");
  const [form5AssessmentComponents, errorForm5AssessmentComponents] = useField(
    "form5AssessmentComponents"
  );
  const [form5LearningDiversitySupport, errorForm5LearningDiversitySupport] =
    useField("form5LearningDiversitySupport");
  const [
    form5AcademicGrievanceRedressal,
    errorForm5AcademicGrievanceRedressal,
  ] = useField("form5AcademicGrievanceRedressal");
  const [form5Learning7, errorForm5Learning7] = useField("form5Learning7");
  const [form5TeachingDays, errorForm5TeachingDays] =
    useField("form5TeachingDays");
  const [form5Learning72, errorForm5Learning72] = useField("form5Learning72");
  const [form5ExamToResultDays, errorForm5ExamToResultDays] = useField(
    "form5ExamToResultDays"
  );

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchLearningAndTeaching();
    }
  }, [InstId]);

  const fetchLearningAndTeaching = () => {
    getLearningTeaching(InstId, API_VARIANT_TYPE?.MLT_AUTO_COLLEGE)
      .then((res) => {
        setCountValue(7);

        if (res) {
          // 5.1 Pedagogical Approaches
          setFieldValue(
            "form5Strategy",
            res?.pedagogicalApproaches?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );
          setFieldValue(
            "form5OtherStrategyDetails",
            res?.pedagogicalApproaches?.otherStrategyDetails
          );

          // 5.2 Learning Management System
          setFieldValue(
            "form5EffectiveUses",
            res?.learningManagementSystem?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          // 5.3 Industry -Academia Linkage
          setFieldValue(
            "form5IndustryAcademiaLinkage",
            res?.industryAcademiaLinkage?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          // 5.4 Assessment Components
          setFieldValue(
            "form5AssessmentComponents",
            res?.assessmentComponents?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );
          setFieldValue(
            "form5AssessmentOtherDetails",
            res?.assessmentComponents?.otherComponentDetails
          );

          // 5.5 Catering to Learning Diversity
          setFieldValue(
            "form5LearningDiversitySupport",
            res?.learningDiversitySupport?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          // 5.6 Academic Grievances Redressal
          setFieldValue(
            "form5AcademicGrievanceRedressal",
            res?.academicGrievanceRedressal?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          // 5.7 Adherence to Academic Calendar
          // 5.7.1.1
          setFieldValue("form5TeachingDays", [
            res?.academicCalendarAdherence?.teachingDays != null
              ? res.academicCalendarAdherence.teachingDays
              : { year1: "", year2: "", year3: "" },
          ]);

          // 5.7.2.1
          setFieldValue("form5ExamToResultDays", [
            res?.academicCalendarAdherence?.examToResultDays != null
              ? res.academicCalendarAdherence.examToResultDays
              : { year1: "", year2: "", year3: "" },
          ]);

          //  5.7.1
          // setFieldValue(
          //   "form5Learning7",
          //   res?.academicCalendarAdherence?.averageTeachingDays
          // );
          // setFieldValue(
          //   "form5Learning72",
          //   res?.academicCalendarAdherence?.examToResultAvg
          // );
        } else {
          console.error("No data found");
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
      .finally(() => {});
  };

  return (
    <Grid container direction="column" spacing={3}>
      {/* 5.1 Pedagogical Approaches */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {"5.1 Pedagogical Approaches"}
              </Typography>
              {/* <HelpTooltip title="Select all that apply" /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {"5.1.1 Teaching-learning strategies include"}
                </Typography>
                <MultiSelectCheckboxField
                  name="form5Strategy"
                  value={form5Strategy.value}
                  otherDetailsName="form5OtherStrategyDetails"
                  options={[
                    "Case-Based and Scenario-Based Learning",
                    "Flipped Classroom with multidisciplinary Content ",
                    "Collaborative and Cooperative Learning",
                    "Individual learning/self-study",
                    "Technology-based learning",
                    "Peer teaching",
                    "Problem-based Learning",
                    "Any other, please specify",
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.2 Learning Management System */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {"5.2 Learning Management System"}
              </Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Screen shots/Web-link of selected LMS modules should reflect institution name",
                      "Details of LMS server logbook, virtual labs, and other online learning tools may be sought during verification",
                    ].map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                }
              />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {
                    "5.2.1 Effective use of the Institution’s LMS is reflected through the following"
                  }
                </Typography>
                <MultiSelectCheckboxField
                  name="form5EffectiveUses"
                  value={form5EffectiveUses.value}
                  options={[
                    "Sharing teaching materials",
                    "Discussion forum and chat rooms",
                    "Submission of Assignments",
                    "Assessment of outcomes",
                    "Blended learning support",
                    "None of the above",
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.3 Industry -Academia Linkage */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {"5.3 Industry -Academia Linkage"}
              </Typography>
              <HelpTooltip
                title={
                  "Sample evaluative report submitted by the students upon completion of field/industry visits may be"
                }
              />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {
                    "5.3.1 Nature of industry-academia collaborations and activities including the following"
                  }
                </Typography>
                <MultiSelectCheckboxField
                  name="form5IndustryAcademiaLinkage"
                  value={form5IndustryAcademiaLinkage.value}
                  options={[
                    "Collaborative workshops/ seminars/conferences/hackathons /Webinars with industry and  other stakeholders  ",
                    "Collaborations and activities with multidisciplinary focus",
                    "Lectures from Industry experts",
                    "Field/Industry visit",
                    "None of the above",
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.4 Assessment Components */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {"5.4 Assessment Components"}
              </Typography>
              {/* <HelpTooltip title="Select all that apply" /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {
                    "5.4.1 The Continuous Evaluation system involves the following"
                  }
                </Typography>
                <MultiSelectCheckboxField
                  name="form5AssessmentComponents"
                  value={form5AssessmentComponents.value}
                  otherDetailsName="form5AssessmentOtherDetails"
                  options={[
                    "Quiz with MCQ",
                    "Case Study",
                    "Projects",
                    "Assignments",
                    "Seminar Presentations",
                    "Any other, please specify",
                    "None of the above",
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.5 Catering to Learning Diversity */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {"5.5 Catering to Learning Diversity"}
              </Typography>
              {/* <HelpTooltip title="Select all that apply" /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {"5.5.1 Support for Differential Learning includes"}
                </Typography>
                <MultiSelectCheckboxField
                  name="form5LearningDiversitySupport"
                  value={form5LearningDiversitySupport.value}
                  options={[
                    "Remedial Teaching",
                    "Bridge Courses",
                    "Advanced Courses",
                    "Language Proficiency Courses",
                    "Teaching and writing examinations in Bharatiya Bhashas",
                    "Providing textbooks in Bharatiya Bhashas",
                    "None of the above",
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.6 Academic Grievances Redressal */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {"5.6 Academic Grievances Redressal"}
              </Typography>
              <HelpTooltip
                title={
                  "Sample documents for each option may be sought during verification"
                }
              />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {"5.6.1 Academic-related grievance redressal includes"}
                </Typography>
                <MultiSelectCheckboxField
                  name="form5AcademicGrievanceRedressal"
                  value={form5AcademicGrievanceRedressal.value}
                  options={[
                    "Sharing copies of answer-scripts",
                    "Re-totaling",
                    "Re-evaluation",
                    "Condonation of Shortage of attendance",
                    "None of the above",
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.7 Adherence to Academic Calendar */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("5.7 Adherence to Academic Calendar")}
              </Typography>
              <HelpTooltip
                title={t(
                  "Relevant proof showing timely handing over of degree certificates"
                )}
              />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {"5.7 Adherence to Academic Calendar"}
                </Typography>
                <HelpTooltip
                  title={
                    "Relevant proof showing timely handing over of degree certificates"
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"5.7"}
                  attributeType={"autonomous"}
                />
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              {/* 5.7.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {
                    "5.7.1 Average number of teaching days during the last three years"
                  }
                </Typography>
                <FormControl>
                  <AutoFieldText
                    name={form5Learning7.name}
                    value={form5Learning7.value}
                  />
                </FormControl>
              </Grid>

              {/* 5.7.1.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {
                    "5.7.1.1 Number of teaching days year-wise during the last three years"
                  }
                </Typography>
                <FinancialYearField
                  name={form5TeachingDays.name}
                  value={form5TeachingDays.value}
                  option={["Number of teaching days in a academic year"]}
                  label={"Academic Year"}
                />
              </Grid>

              {/* 5.7.2 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {
                    "5.7.2 Average number of days from the date of last semester-end/ year-end examination till the last date of declaration of results during the last three years"
                  }
                </Typography>
                <FormControl>
                  <AutoFieldText
                    name={form5Learning72.name}
                    value={form5Learning72.value}
                  />
                </FormControl>
              </Grid>

              {/* 5.7.2.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {
                    "5.7.2.1 Number of days from the date of last semester-end/ year-end examination till the last date declaration of results year-wise during the last three years"
                  }
                </Typography>
                <FinancialYearField
                  name={form5ExamToResultDays.name}
                  value={form5ExamToResultDays.value}
                  option={["Number of days"]}
                  label={"Academic Year"}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default LearningAndTeachingMLTATC;
