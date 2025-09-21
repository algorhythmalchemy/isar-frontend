import React, { useEffect } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import FormControl from "@mui/material/FormControl";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import { useField, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";

import AutoFieldText from "@/components/InputFields/AutoFieldText";
import FinancialYearField from "@/components/InputFields/FincialYearField";
import GlobalTemplateDownload from "@/components/GlobalTemplateDownload/GlobalTemplateDownload";
import HelpTooltip from "@/components/InputFields/HelpTool";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";

import { getLearningTeaching } from "../ISARAutonomousAPIServices";

import { useAuth } from "@/context/AuthContext";

const LearningAndTeachingATC = ({ setCountValue, onFormLoadComplete }) => {
  const { t } = useTranslation();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [form5Strategy, errorForm5Strategy] = useField("form5Strategy");
  const [form5OtherStrategyDetails, errorOtherStrategyDetails] = useField(
    "OtherStrategyDetails"
  );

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
    getLearningTeaching(InstId)
      .then((res) => {
        setCountValue(7);

        onFormLoadComplete();

        if (res) {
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

          setFieldValue(
            "form5EffectiveUses",
            res?.learningManagementSystem?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form5IndustryAcademiaLinkage",
            res?.industryAcademiaLinkage?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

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

          setFieldValue(
            "form5LearningDiversitySupport",
            res?.learningDiversitySupport?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form5AcademicGrievanceRedressal",
            res?.academicGrievanceRedressal?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          setFieldValue("form5TeachingDays", [
            res?.academicCalendarAdherence?.teachingDays != null
              ? res.academicCalendarAdherence.teachingDays
              : { year1: "", year2: "", year3: "" },
          ]);

          setFieldValue("form5ExamToResultDays", [
            res?.academicCalendarAdherence?.examToResultDays != null
              ? res.academicCalendarAdherence.examToResultDays
              : { year1: "", year2: "", year3: "" },
          ]);
        } else {
          console.error("No data found");
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };

  return (
    <Grid container direction="column" spacing={3}>
      {/* 5.1 Pedagogical Approaches */}
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3, overflow: "visible" }}>
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">{t("5.1 Pedagogical Approaches")}</Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t("Teaching-learning strategies include")}
                </Typography>
                <MultiSelectCheckboxField
                  name="form5Strategy"
                  value={form5Strategy.value}
                  otherDetailsName="form5OtherStrategyDetails"
                  options={[
                    t("Case-Based and Scenario-Based Learning"),
                    t("Flipped Classroom with multidisciplinary Content"),
                    t("Collaborative and Cooperative Learning"),
                    t("Individual learning/self-study"),
                    t("Technology-based learning"),
                    t("Peer teaching"),
                    t("Problem-based Learning"),
                    t("Any other, please specify"),
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.2 Learning Management System */}
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3, overflow: "visible" }}>
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">{t("5.2 Learning Management System")}</Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t("Effective use of the Institution’s LMS is reflected through the following:")}
                </Typography>
                <MultiSelectCheckboxField
                  name="form5EffectiveUses"
                  value={form5EffectiveUses.value}
                  options={[
                    t("Sharing teaching materials"),
                    t("Discussion forum and chat rooms"),
                    t("Submission of Assignments"),
                    t("Assessment of outcomes"),
                    t("Blended learning support"),
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.3 Industry -Academia Linkage */}
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3, overflow: "visible" }}>
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">{t("5.3 Industry -Academia Linkage")}</Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t("Nature of industry-academia collaborations and activities including the following:")}
                </Typography>
                <MultiSelectCheckboxField
                  name="form5IndustryAcademiaLinkage"
                  value={form5IndustryAcademiaLinkage.value}
                  options={[
                    t("Collaborative workshops/ seminars/conferences/hackathons/Webinars with industry and other stakeholders"),
                    t("Collaborations and activities with multi-disciplinary focus"),
                    t("Lectures from Industry experts"),
                    t("Field/Industry visit"),
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.4 Assessment Components */}
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3, overflow: "visible" }}>
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">{t("5.4 Assessment Components")}</Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t("The Continuous Evaluation system involves the following:")}
                </Typography>
                <MultiSelectCheckboxField
                  name="form5AssessmentComponents"
                  value={form5AssessmentComponents.value}
                  otherDetailsName="form5AssessmentOtherDetails"
                  options={[
                    t("Quiz with MCQ"),
                    t("Case Study"),
                    t("Projects"),
                    t("Assignments"),
                    t("Seminar Presentations"),
                    t("Any other, please specify"),
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.5 Catering to Learning Diversity */}
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3, overflow: "visible" }}>
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">{t("5.5 Catering to Learning Diversity")}</Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t("Support for Differential Learning includes:")}
                </Typography>
                <MultiSelectCheckboxField
                  name="form5LearningDiversitySupport"
                  value={form5LearningDiversitySupport.value}
                  options={[
                    t("Remedial Teaching"),
                    t("Bridge Courses"),
                    t("Advanced Courses"),
                    t("Language Proficiency Courses"),
                    t("Teaching and writing examinations in Bharatiya Bhashas"),
                    t("Providing textbooks in Bharatiya Bhashas"),
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.6 Academic Grievances Redressal */}
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3, overflow: "visible" }}>
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">{t("5.6 Academic Grievances Redressal")}</Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t("Academic-related grievance redressal includes:")}
                </Typography>
                <MultiSelectCheckboxField
                  name="form5AcademicGrievanceRedressal"
                  value={form5AcademicGrievanceRedressal.value}
                  options={[
                    t("Sharing copies of answer-scripts"),
                    t("Re-totaling"),
                    t("Re-evaluation"),
                    t("Condonation of Shortage of attendance"),
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.7 Adherence to Academic Calendar */}
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3, overflow: "visible" }}>
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">{t("5.7 Adherence to Academic Calendar")}</Typography>
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t("5.7.1 Average number of teaching days during the last three years")}
                </Typography>
              </Grid>

              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t("5.7.1.1 Number of teaching days year-wise during the last three years")}
                </Typography>
                <FinancialYearField
                  name={form5TeachingDays.name}
                  value={form5TeachingDays.value}
                  option={["Number of teaching days in a academic year"]}
                  label={t("Academic Year")}
                />
              </Grid>

              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t("5.7.2 Average number of days from the date of last semester-end/ year-end examination till the last date of declaration of results during the last three years")}
                </Typography>
              </Grid>

              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t("5.7.2.1 Number of days from the date of last semester-end/ year-end examination till the last date declaration of results year-wise during the last three years")}
                </Typography>
                <FinancialYearField
                  name={form5ExamToResultDays.name}
                  value={form5ExamToResultDays.value}
                  option={["Number of days"]}
                  label={t("Academic Year")}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default LearningAndTeachingATC;
