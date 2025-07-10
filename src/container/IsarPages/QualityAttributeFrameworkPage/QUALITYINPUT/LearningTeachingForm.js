import React, { useEffect } from "react";
import { useField, useFormikContext } from "formik";
import {
  Grid,
  Card,
  CardContent,
  Box,
  Typography,
  FormControl,
  FormHelperText,
  IconButton,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import AutoFieldText from "@/components/InputFields/AutoFieldText";
import { useDispatch } from "react-redux";
import HelpTooltip from "@/components/InputFields/HelpTool";
import FinancialYearField from "@/components/InputFields/FincialYearField";
import SuportingDocument from "@/components/InputFields/SuportingDocument";
import { getLearningTeaching } from "../../ISARUniversity/ISARUniversityAPIServices";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { useAuth } from "@/context/AuthContext";
import SupportingExcelDocument from "@/components/InputFields/SupportingExcelDocumenet";

export default function LearningSectionForm() {
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const dispatch = useDispatch();
  const { values, setFieldValue } = useFormikContext();

  const fetchData = async () => {
    try {
      const res = await getLearningTeaching(InstId);
      console.log(res);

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
        "form5effectiveUses",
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
      setFieldValue("form5Learning7Doc", [
        res?.academicCalendarAdherence?.supportingDocuments,
      ]);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // useField hooks
  const [form5Strategy, eerorform5Strategy] = useField("form5Strategy");
  const [form5OtherStrategyDetails, errorOtherStrategyDetails] = useField(
    "OtherStrategyDetails"
  );
  const [form5OtherStrategyFile, errorOtherStrategyFile] = useField(
    "OtherStrategyDetails"
  );

  const [form5OtherStrategyOptions, errorOtherStrategyOptions] = useField(
    "OtherStrategyDetails"
  );

  const [form5OtherComponentDetails, errorOtherComponentDetails] = useField(
    "form5OtherComponentDetails"
  );
  const [form5otherComponentFile, errorOtherComponentFile] = useField(
    "form5otherComponentFile"
  );

  const [form5otherComponentDetailsOptions, errorOtherComponentDetailsOptions] =
    useField("form5otherComponentDetailsOptions");

  const [form5effectiveUses, errorform5effectiveUses] =
    useField("form5effectiveUses");
  const [form5IndustryAcademiaLinkage, errorform5IndustryAcademiaLinkage] =
    useField("form5IndustryAcademiaLinkage");
  const [form5AssessmentComponents, errorform5AssessmentComponents] = useField(
    "form5AssessmentComponents"
  );
  const [form5LearningDiversitySupport, errorform5LearningDiversitySupport] =
    useField("form5LearningDiversitySupport");
  const [
    form5AcademicGrievanceRedressal,
    errorform5AcademicGrievanceRedressal,
  ] = useField("form5AcademicGrievanceRedressal");
  const [form2Learning7, errorForm2Learning7] = useField("form2Learning7");
  const [form5TeachingDays, errorform5TeachingDays] =
    useField("form5TeachingDays");
  const [form2Learning72, errorform2Learning72] = useField("form2Learning72");
  const [form5ExamToResultDays, errorform5ExamToResultDays] = useField(
    "form5ExamToResultDays"
  );
  const [form2Learning74, errorform2Learning74] = useField("form2Learning74");
  const [form5ResultToDegreeDays, errorform5ResultToDegreeDays] = useField(
    "form5ResultToDegreeDays"
  );
  const [form5Learning7Doc, errorform5Learning7Doc] =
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
              <Typography variant="h6">5.1 Pedagogical Approaches</Typography>
              {/* <HelpTooltip title="Select all that apply" /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  Teaching-learning strategies include
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    eerorform5Strategy.touched && eerorform5Strategy.error
                  )}
                >
                  <MultiSelectCheckboxField
                    name={form5Strategy.name}
                    value={form5Strategy.value}
                    otherDetailsName="form5OtherStrategyDetails"
                    options={[
                      "Collaborative and Cooperative Learning",
                      "Individual learning/self-study",
                      "Technology-based learning",
                      "Peer teaching",
                      "Problem-based Learning",
                      "Any other, please specify",
                    ]}
                  />
                  {eerorform5Strategy.touched && eerorform5Strategy.error && (
                    <FormHelperText>
                      <Typography>{eerorform5Strategy.error}</Typography>
                    </FormHelperText>
                  )}
                </FormControl>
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
                5.2 Learning Management System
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
                  Effective use of the Institution’s LMS is reflected through
                  the following:
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorform5effectiveUses.touched &&
                      errorform5effectiveUses.error
                  )}
                >
                  <MultiSelectCheckboxField
                    name={form5effectiveUses.name}
                    value={form5effectiveUses.value}
                    options={[
                      "Sharing teaching materials",
                      "Discussion forum and chat rooms",
                      "Submission of Assignments",
                      "Assessment of outcomes",
                      "Blended learning support",
                    ]}
                  />
                  {errorform5effectiveUses.touched &&
                    errorform5effectiveUses.error && (
                      <FormHelperText>
                        <Typography>
                          {" "}
                          {errorform5effectiveUses.error}
                        </Typography>
                      </FormHelperText>
                    )}
                </FormControl>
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
                5.3 Industry -Academia Linkage
              </Typography>
              <HelpTooltip title="Sample evaluative report submitted by the students upon completion of field/industry visits may be" />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  Nature of industry-academia collaborations and activities
                  including the following:
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorform5IndustryAcademiaLinkage.touched &&
                      errorform5IndustryAcademiaLinkage.error
                  )}
                >
                  <MultiSelectCheckboxField
                    name={form5IndustryAcademiaLinkage.name}
                    value={form5IndustryAcademiaLinkage.value}
                    options={[
                      "Lectures from Industry experts",
                      "Collaborative workshops/ seminars/conferences/Webinars with industry and other stakeholders",
                      "Field/Industry visit",
                    ]}
                  />
                  {errorform5IndustryAcademiaLinkage.touched &&
                    errorform5IndustryAcademiaLinkage.error && (
                      <FormHelperText>
                        <Typography>
                          {" "}
                          {errorform5IndustryAcademiaLinkage.error}
                        </Typography>
                      </FormHelperText>
                    )}
                </FormControl>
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
              <Typography variant="h6">5.4 Assessment Components</Typography>
              {/* <HelpTooltip title="Select all that apply" /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  The Continuous Evaluation system involves the following:
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorform5AssessmentComponents.touched &&
                      errorform5AssessmentComponents.error
                  )}
                >
                  <MultiSelectCheckboxField
                    name={form5AssessmentComponents.name}
                    value={form5AssessmentComponents.value}
                    otherDetailsName="form5AssessmentOtherDetails"
                    options={[
                      "Quiz with MCQ",
                      "Case Study",
                      "Projects",
                      "Assignments",
                      "Seminar Presentations",
                      "Any other, please specify",
                    ]}
                  />
                  {errorform5AssessmentComponents.touched &&
                    errorform5AssessmentComponents.error && (
                      <FormHelperText>
                        <Typography>
                          {errorform5AssessmentComponents.error}
                        </Typography>
                      </FormHelperText>
                    )}
                </FormControl>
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
                5.5 Catering to Learning Diversity
              </Typography>
              {/* <HelpTooltip title="Select all that apply" /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  Support for Differential Learning includes:
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorform5LearningDiversitySupport.touched &&
                      errorform5LearningDiversitySupport.error
                  )}
                >
                  <MultiSelectCheckboxField
                    name={form5LearningDiversitySupport.name}
                    value={form5LearningDiversitySupport.value}
                    options={[
                      "Remedial Teaching",
                      "Bridge Courses",
                      "Advanced Courses",
                      "Language Proficiency Courses",
                      "Teaching and writing examinations in Bharatiya Bhashas",
                      "Providing textbooks in Bharatiya Bhashas",
                    ]}
                  />
                  {errorform5LearningDiversitySupport.touched &&
                    errorform5LearningDiversitySupport.error && (
                      <FormHelperText>
                        <Typography>
                          {errorform5LearningDiversitySupport.error}
                        </Typography>
                      </FormHelperText>
                    )}
                </FormControl>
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
                5.6 Academic Grievances Redressal
              </Typography>
              <HelpTooltip title="Sample documents for each option may be sought during verification" />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  Academic-related grievance redressal includes:
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorform5AcademicGrievanceRedressal.touched &&
                      errorform5AcademicGrievanceRedressal.error
                  )}
                >
                  <MultiSelectCheckboxField
                    name={form5AcademicGrievanceRedressal.name}
                    value={form5AcademicGrievanceRedressal.value}
                    options={[
                      "Sharing copies of answer-scripts",
                      "Re-totaling",
                      "Re-evaluation",
                      "Condonation of Shortage of attendance",
                    ]}
                  />
                  {errorform5AcademicGrievanceRedressal.touched &&
                    errorform5AcademicGrievanceRedressal.error && (
                      <FormHelperText>
                        <Typography>
                          {errorform5AcademicGrievanceRedressal.error}
                        </Typography>
                      </FormHelperText>
                    )}
                </FormControl>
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
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                5.7 Adherence to Academic Calendar
              </Typography>
              <HelpTooltip title="Relevant proof showing timely handing over of degree certificates" />
            </Box>
            <Grid container direction="column" spacing={2}>
              {/* 5.7.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  5.7.1 Average number of teaching days during the last three
                  years
                </Typography>
                <FormControl
                  error={Boolean(
                    errorForm2Learning7.touched && errorForm2Learning7.error
                  )}
                >
                  <AutoFieldText
                    name={form2Learning7.name}
                    value={form2Learning7.value}
                  />
                  {errorForm2Learning7.touched && errorForm2Learning7.error && (
                    <FormHelperText>
                      {" "}
                      <Typography>{errorForm2Learning7.error}</Typography>
                    </FormHelperText>
                  )}
                </FormControl>
              </Grid>

              {/* 5.7.1.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  5.7.1.1 Number of teaching days year-wise during the last
                  three years
                </Typography>
                <FinancialYearField
                  name={form5TeachingDays.name}
                  value={form5TeachingDays.value}
                  option={["Number of teaching days in a academic year"]}
                />
              </Grid>

              {/* 5.7.2 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  5.7.2 Average number of days from the date of last
                  semester-end/ year-end examination till the last date of
                  declaration of results during the last three years
                </Typography>
                <FormControl
                  error={Boolean(
                    errorform2Learning72.touched && errorform2Learning72.error
                  )}
                >
                  <AutoFieldText
                    name={form2Learning72.name}
                    value={form2Learning72.value}
                  />
                  {errorform2Learning72.touched &&
                    errorform2Learning72.error && (
                      <FormHelperText>
                        {errorform2Learning72.error}
                      </FormHelperText>
                    )}
                </FormControl>
              </Grid>

              {/* 5.7.2.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  5.7.2.1 Number of days from the date of last semester-end/
                  year-end examination till the last date declaration of results
                  year-wise during the last three years
                </Typography>
                <FinancialYearField
                  name={form5ExamToResultDays.name}
                  value={form5ExamToResultDays.value}
                  option={["Number of days"]}
                />
              </Grid>

              {/* 5.7.3 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  5.7.3 Average number of days taken from declaration of results
                  to handing over the degree certificate to the student during
                  the last three years
                </Typography>
                <FormControl
                  error={Boolean(
                    errorform2Learning74.touched && errorform2Learning74.error
                  )}
                >
                  <AutoFieldText
                    name={form2Learning74.name}
                    value={form2Learning74.value}
                  />
                  {errorform2Learning74.touched &&
                    errorform2Learning74.error && (
                      <FormHelperText>
                        {errorform2Learning74.error}
                      </FormHelperText>
                    )}
                </FormControl>
              </Grid>

              {/* 5.7.3.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  5.7.3.1 . Number of days taken from declaration of results to
                  handing over the degree certificate to the students’ year-wise
                  during the last three years
                </Typography>
                <FinancialYearField
                  name={form5ResultToDegreeDays.name}
                  value={form5ResultToDegreeDays.value}
                  option={["Number of days"]}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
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
                    <SupportingExcelDocument
                      QuestionId={"5.7"}
                      namepreviewUrl={`form5Learning7Doc[${idx}].previewUrl`}
                      namePurpose={`form5Learning7Doc[${idx}].purpose`}
                      nameFile={`form5Learning7Doc[${idx}].fileId`}
                      value={item.fileId}
                      acceptedFileTypes=".xlsx,.xls"
                      maxFileSizeMB={2}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form5Learning7Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(saveStep({ form5Learning7Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form5Learning7Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(saveStep({ form5Learning7Doc: updated }));
                      }}
                    />

                    {form5Learning7Doc.value.length > 1 && (
                      <IconButton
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
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
