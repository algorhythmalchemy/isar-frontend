import React, { useEffect } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import FormControl from "@mui/material/FormControl";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";

import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

import { useDispatch } from "react-redux";
import { useField, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";

import AutoFieldText from "@/components/InputFields/AutoFieldText";
import FinancialYearField from "@/components/InputFields/FincialYearField";
import GlobalTemplateDownload from "@/components/GlobalTemplateDownload/GlobalTemplateDownload";
import HelpTooltip from "@/components/InputFields/HelpTool";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import SupportingDocument from "@/components/InputFields/SuportingDocument";

import { getLearningTeaching } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";

import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const LearningAndTeachingSKU = ({
  setCountValue,
  disabled,
  QuestionData,
  SubmitForm,
  Ref,
  FieldId,
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [form5Strategy, errorForm5Strategy] = useField("form5Strategy");
  const [form5OtherStrategyDetails, errorForm5OtherStrategyDetails] = useField(
    "form5OtherStrategyDetails"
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
  const [form5IndustryAcademiaLinkage, errorForm5IndustryAcademiaLinkage] =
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
  const [form5Learning74, errorForm5Learning74] = useField("form5Learning74");
  const [form5ResultToDegreeDays, errorForm5ResultToDegreeDays] = useField(
    "form5ResultToDegreeDays"
  );
  const [form5Learning7Doc, errorForm5Learning7Doc] =
    useField("form5Learning7Doc");

  const handleAdd = (fieldName, questionId) => {
    const currentData = values[fieldName] || [];
    const updatedData = [
      ...currentData,
      { purpose: "", fileId: "", questionId: questionId },
    ];
    setFieldValue(fieldName, updatedData);
  };

  const handleRemove = (fieldName, idx) => {
    const currentData = values[fieldName] || [];

    if (Array.isArray(currentData) && idx >= 0 && idx < currentData.length) {
      const updated = [...currentData];
      updated.splice(idx, 1); // remove item at index
      setFieldValue(fieldName, updated);
    }
  };

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchLearningAndTeaching();
    }
  }, [InstId, FieldId]);

  const fetchLearningAndTeaching = async () => {
    try {
      const res = await getLearningTeaching(
        InstId,
        API_VARIANT_TYPE?.SK_UNIVERSITY
      );
      if (res) {
        setCountValue(7);

        setFieldValue(
          "form5OtherStrategyDetails",
          res?.pedagogicalApproaches?.otherStrategyDetails
        );
        setFieldValue(
          "form5Strategy",
          res?.pedagogicalApproaches?.supportingDocuments.map((item) => ({
            optionId: item?.optionId,
            documents: item,
          }))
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
          res?.academicGrievanceRedressal?.supportingDocuments.map((item) => ({
            optionId: item?.optionId,
            documents: item,
          }))
        );
        setFieldValue(
          "form5GrievanceOtherDetails",
          res?.academicGrievanceRedressal?.grievanceOtherComponentDetails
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

        setFieldValue("form5ResultToDegreeDays", [
          res?.academicCalendarAdherence?.resultToDegreeDays != null
            ? res.academicCalendarAdherence.resultToDegreeDays
            : { year1: "", year2: "", year3: "" },
        ]);

        // setFieldValue(
        //   "form5Learning7",
        //   res?.academicCalendarAdherence?.averageTeachingDays
        // );
        // setFieldValue(
        //   "form5Learning72",
        //   res?.academicCalendarAdherence?.examToResultAvg
        // );
        // setFieldValue(
        //   "form5Learning74",
        //   res?.academicCalendarAdherence?.resultToDegreeAvg
        // );

        setFieldValue(
          "form5Learning7Doc",
          res?.academicCalendarAdherence?.supportingDocuments || [
            {
              purpose: "",
              fileId: "",
              questionId: "5.7",
              previewUrl: "",
            },
          ]
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Grid container direction="column" spacing={3}>
      {/* 5.1 Pedagogical Approaches */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="5.1"
          key={"5.1"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("5.1 Pedagogical Approaches")}
              </Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t("5.1.1 Teaching-learning strategies include")}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["5.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="5.1"
                  name="form5Strategy"
                  value={form5Strategy.value}
                  otherDetailsName="form5OtherStrategyDetails"
                  options={[
                    t("Collaborative and Cooperative Learning"),
                    t("Individual learning/self-study"),
                    t("Technology-based learning"),
                    t("Peer teaching"),
                    t("Problem-based Learning"),
                    t("Live Project"),
                    t("On-the-Job Training"),
                    t("Digital Pedagogy"),
                    t("Any other"),
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["5.1"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`5.questions[5.1]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["5.1"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="5"
                  questionId="5.1"
                />
              )}

            {QuestionData?.["5.1"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["5.1"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["5.1"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 5.2 Learning Management System */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="5.2"
          key={"5.2"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("5.2 Learning Management System")}
              </Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Screenshots/Web-link of selected LMS modules should reflect institution name",
                      "Details of LMS server logbook, virtual labs, and other online learning tools may be sought during the verification",
                    ]?.map((item, index) => (
                      <li key={index}>{t(item)}</li>
                    ))}
                  </ul>
                }
              />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "5.2.1 Effective use of the Institution’s LMS is reflected through the following"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["5.2"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="5.2"
                  name="form5EffectiveUses"
                  value={form5EffectiveUses.value}
                  options={[
                    t("Sharing teaching materials"),
                    t("Discussion forum and chat rooms"),
                    t("Submission of Assignments"),
                    t("Assessment of outcomes"),
                    t("Blended learning support"),
                    t("No LMS Facility"),
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["5.2"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`5.questions[5.2]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["5.2"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="5"
                  questionId="5.2"
                />
              )}

            {QuestionData?.["5.2"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["5.2"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["5.2"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 5.3 Industry-Academia Collaborations and Linkages */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="5.3"
          key={"5.3"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("5.3 Industry-Academia Collaborations and Linkages")}
              </Typography>
              <HelpTooltip title="Sample evaluative report submitted by the students upon completion of field/industry visits may be sought" />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "5.3.1 Nature of industry-academia collaborations and activities including the following"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["5.3"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="5.3"
                  name="form5IndustryAcademiaLinkage"
                  value={form5IndustryAcademiaLinkage.value}
                  // options={[
                  //   t("Lectures from Industry experts"),
                  //   t(
                  //     "Collaborative workshops/ seminars/conferences/Webinars with industry and other stakeholders"
                  //   ),
                  //   t("Field/Industry visit"),
                  // ]}
                  options={[
                    t("Lectures from Industry experts"),
                    t(
                      "Collaborative workshops/ seminars/conferences/Webinars with industry and stakeholders"
                    ),
                    t("Field/Industry visit"),
                    t("Short Term, UG and PG programme with Industry"),
                    t("Up-skilling and re-skilling programme with Industry"),
                    t(
                      "Centre of Excellence developed in association (funds) with Industries"
                    ),
                    t(
                      "Industries/ Corporate infrastructure being used for On-the- job training"
                    ),
                    t("None of the above"),
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["5.3"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`5.questions[5.3]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["5.3"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="5"
                  questionId="5.3"
                />
              )}

            {QuestionData?.["5.3"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["5.3"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["5.3"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 5.4 Assessment Components relating to  Learning Outcomes */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="5.4"
          key={"5.4"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("5.4 Assessment Components relating to  Learning Outcomes")}
              </Typography>
              <HelpTooltip
                title={
                  "Sample lesson plan of courses with specific assessment method may be sought during verification"
                }
              />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "5.4.1 The Continuous Evaluation system involves the following"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["5.4"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="5.4"
                  name="form5AssessmentComponents"
                  value={form5AssessmentComponents.value}
                  otherDetailsName="form5AssessmentOtherDetails"
                  options={[
                    t("Quiz with MCQ"),
                    t("Case Study"),
                    t("Projects"),
                    t("Assignments"),
                    t("Seminar Presentations"),
                    t("Skill Assessment"),
                    t("Hands-on skills/ Workshop skills"),
                    t("Employability skills Soft skills, and life skills"),
                    t("On Demand Assessment"),
                    t(
                      "Any other, please specify (For eg: Self-assessment, Peer Assessment, Assessment of Vocational Skills)"
                    ),
                    t("None of the above"),
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["5.4"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`5.questions[5.4]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["5.4"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="5"
                  questionId="5.4"
                />
              )}

            {QuestionData?.["5.4"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["5.4"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["5.4"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 5.5 Catering to Learning Diversity */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="5.5"
          key={"5.5"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("5.5 Catering to Learning Diversity")}
                <HelpTooltip
                  title={
                    "Circular and time-table of differential learning classes as claimed may be sought during verification"
                  }
                />
              </Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t("5.5.1 Support for Differential Learning includes")}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["5.5"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="5.5"
                  name="form5LearningDiversitySupport"
                  value={form5LearningDiversitySupport.value}
                  options={[
                    t("Remedial Teaching"),
                    t("Bridge Courses"),
                    t("Advanced Courses"),
                    t("Language Proficiency Courses"),
                    t("Teaching and writing examinations in Bharatiya Bhashas"),
                    t("Employability skills Soft skills, and life skills"),
                    t("Providing textbooks in Bharatiya Bhashas"),
                    t("None of the above"),
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["5.5"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`5.questions[5.5]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["5.5"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="5"
                  questionId="5.5"
                />
              )}

            {QuestionData?.["5.5"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["5.5"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["5.5"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 5.6 Academic and skilling-related Grievances Redressal */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="5.6"
          key={"5.6"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("5.6 Academic and skilling-related Grievances Redressal")}
              </Typography>
              <HelpTooltip title="Sample documents for each option may be sought during verification" />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "5.6.1 Academic and skilling-related grievance redressal include"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["5.6"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="5.6"
                  name="form5AcademicGrievanceRedressal"
                  value={form5AcademicGrievanceRedressal.value}
                  otherDetailsName="form5GrievanceOtherDetails"
                  options={[
                    t("Sharing copies of answer-scripts"),
                    t("Re-totaling"),
                    t("Re-evaluation"),
                    t("Condonation of Shortage of attendance"),
                    t("Any other innovative method employed"),
                    t("None of the above"),
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["5.6"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`5.questions[5.6]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["5.6"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="5"
                  questionId="5.6"
                />
              )}

            {QuestionData?.["5.6"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["5.6"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["5.6"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 5.7 Adherence to Academic calendar including internship, apprenticeship, on-the-job training, project work, training and collaboration with industry, etc. */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="5.7"
          key={"5.7"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t("5.7 Adherence to Academic calendar")}
                </Typography>
                <HelpTooltip title="Relevant proof showing timely handing over of degree certificates" />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"5.7"}
                  attributeType={"university"}
                />
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              {/* 5.7.1 */}
              {/* <Grid size={{ xs: 12 }}>
                <Typography variant="body1">
                  {t(
                    "5.7.1 Whether the number of teaching days are followed as per UGC guidelines"
                  )}
                </Typography>
              </Grid> */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "5.7.1 Average number of teaching (including internship, apprenticeship, on-the-job training, project work, training and collaboration with industry, etc.) followed as per UGC guidelines during the last three years "
                  )}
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
                  {t(
                    "5.7.1.1 Number of teaching days year-wise during the last three years"
                  )}
                </Typography>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["5.7"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form5TeachingDays.name}
                  value={form5TeachingDays.value}
                  option={["Number of teaching days in a academic year"]}
                  label="Academic Year"
                />
              </Grid>

              {/* 5.7.2 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "5.7.2 Average number of days from the date of last semester-end/ year-end examination till the last date of declaration of results during the last three years"
                  )}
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
                  {t(
                    "5.7.2.1 Number of days from the date of last semester-end/ year-end examination till the last date declaration of results year-wise during the last three years"
                  )}
                </Typography>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["5.7"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form5ExamToResultDays.name}
                  value={form5ExamToResultDays.value}
                  option={["Number of days"]}
                  label="Academic Year"
                />
              </Grid>

              {/* 5.7.3 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "5.7.3 Average number of days taken from declaration of results to handing over the degree certificate to the student during the last three years"
                  )}
                </Typography>
                <FormControl>
                  <AutoFieldText
                    name={form5Learning74.name}
                    value={form5Learning74.value}
                  />
                </FormControl>
              </Grid>

              {/* 5.7.3.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "5.7.3.1 Number of days taken from declaration of results to handing over the degree certificate to the student's year-wise during the last three years"
                  )}
                </Typography>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["5.7"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form5ResultToDegreeDays.name}
                  value={form5ResultToDegreeDays.value}
                  option={["Number of days"]}
                  label="Academic Year"
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Academic Calendar attested by the competent authority (Registrar)",
                          "Reports from Controller of Examination (CoE)/ Registrar Evaluation mentioning the name of the programme, end date of the examination and date of announcement of the results along with the number of days elapsed, for all the programmes for each year of the assessment period",
                          "Attested copy of Office order regarding examination date and result declaration date year-wise/semester-wise",
                          "Examination timetable released by the Controller of Examination",
                          "Notification/Invitation reflecting the date of Convocation held",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form5Learning7Doc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SupportingDocument
                      disabled={
                        disabled ||
                        QuestionData?.["5.7"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"5.7"}
                      namepreviewUrl={`form5Learning7Doc[${idx}].previewUrl`}
                      namePurpose={`form5Learning7Doc[${idx}].purpose`}
                      nameFile={`form5Learning7Doc[${idx}].fileId`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                      onChange={(file) => {
                        const updated = form5Learning7Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(
                          saveSKUniversityStep({ form5Learning7Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form5Learning7Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(
                          saveSKUniversityStep({ form5Learning7Doc: updated })
                        );
                      }}
                    />

                    {form5Learning7Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["5.7"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form5Learning7Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form5Learning7Doc.value.length - 1 &&
                      form5Learning7Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["5.7"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() => handleAdd("form5Learning7Doc", "5.7")}
                          sx={{ color: "#162F6A", ml: 1 }}
                          aria-label="Add another document"
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                      )}
                  </Box>
                ))}
              </Grid>
            </Grid>
            {QuestionData?.["5.7"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`5.questions[5.7]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["5.7"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="5"
                  questionId="5.7"
                />
              )}

            {QuestionData?.["5.7"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["5.7"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["5.7"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default LearningAndTeachingSKU;
