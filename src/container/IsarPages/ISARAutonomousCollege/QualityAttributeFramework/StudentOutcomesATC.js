import React, { useEffect } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import FormControl from "@mui/material/FormControl";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import { useDispatch } from "react-redux";
import { useField, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";

import AutoFieldText from "@/components/InputFields/AutoFieldText";
import FinancialYearField from "@/components/InputFields/FincialYearField";
import GlobalTemplateDownload from "@/components/GlobalTemplateDownload/GlobalTemplateDownload";
import HelpTooltip from "@/components/InputFields/HelpTool";
import InputTextField from "@/components/InputFields/InputTextField";
import SuportingDocument from "@/components/InputFields/SuportingDocument";

import { getStudentOutcomes } from "../ISARAutonomousAPIServices";

import { useAuth } from "@/context/AuthContext";

const StudentOutcomesATC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [percEnroll, metaPerc] = useField("form2Student1");
  const [yearsAdmit, metaYA] = useField("form2Student12");
  const [yearsSeats, metaYS] = useField("form2Student13");
  const [form2Student1Doc, metaDocs1] = useField("form2Student1Doc");

  const [percGrad, metaGrad] = useField("form2Student2");
  const [yearsGradCount, metaYG] = useField("form2Student21");
  const [yearsGradSeats, metaYGS] = useField("form2Student23");
  const [form2Student2Doc, metaDocs2] = useField("form2Student2Doc");

  const [awardAcad, metaA1] = useField("form2Student3");
  const [form2Student31, metaYA3] = useField("form2Student31");
  const [form2Student3Doc, metaDocs3] = useField("form2Student3Doc");

  const [form2Student4Doc, metaDocs4] = useField("form2Student4Doc");

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchStudentOutcomes();
    }
  }, [InstId]);

  const fetchStudentOutcomes = async () => {
    try {
      const res = await getStudentOutcomes(InstId);

      setFieldValue(
        "form2Student1",
        res?.studentEnrollment?.studentsEnrollmentPercentage
      );
      setFieldValue(
        "form2Student2",
        res?.graduateProgression?.graduateProgressionPercentage
      );

      setFieldValue(
        "form2Student12",

        res?.studentEnrollment?.studentsAdmitted != null
          ? [res?.studentEnrollment?.studentsAdmitted]
          : [{ year1: "", year2: "", year3: "" }]
      );

      setFieldValue(
        "form2Student13",
        res?.studentEnrollment?.sanctionedSeats != null
          ? [res?.studentEnrollment?.sanctionedSeats]
          : [{ year1: "", year2: "", year3: "" }]
      );

      setFieldValue(
        "form2Student1Doc",
        res?.studentEnrollment?.supportingDocuments || [
          { purpose: "", fileId: "", questionId: "8.1", previewUrl: "" },
        ]
      );

      setFieldValue(
        "form2Student21",
        res?.graduateProgression?.progressionData != null
          ? [
              res?.graduateProgression?.progressionData?.year1,
              res?.graduateProgression?.progressionData?.year2,
              res?.graduateProgression?.progressionData?.year3,
            ]
          : [
              { higherEducation: "", placed: "", entrepreneur: "" },
              { higherEducation: "", placed: "", entrepreneur: "" },
              { higherEducation: "", placed: "", entrepreneur: "" },
            ]
      );

      setFieldValue(
        "form2Student23",
        res?.graduateProgression?.studentsGraduated != null
          ? [res?.graduateProgression?.studentsGraduated]
          : [{ year1: "", year2: "", year3: "" }]
      );

      setFieldValue(
        "form2Student2Doc",
        res?.graduateProgression?.supportingDocuments || [
          {
            purpose: "",
            fileId: "",
            questionId: "8.2",
            previewUrl: "",
          },
        ]
      );

      setFieldValue(
        "form2Student3",
        ...res?.awardsAndRecognitions?.academicAwardsCount
      );

      setFieldValue(
        "form2Student31",
        ...res?.awardsAndRecognitions?.curricularAndSportsAwardsCount
      );

      setFieldValue(
        "form2Student3Doc",
        res?.awardsAndRecognitions?.supportingDocuments || [
          {
            purpose: "",
            fileId: "",
            questionId: "8.3",
            previewUrl: "",
          },
        ]
      );

      setFieldValue(
        "form2Student4Doc",
        res?.learningExperienceSurvey?.supportingDocuments || [
          {
            purpose: "",
            fileId: "",
            questionId: "8.4",
            previewUrl: "",
          },
          {
            purpose: "",
            fileId: "",
            questionId: "8.5",
            previewUrl: "",
          },
        ]
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Grid container direction="column" spacing={3}>
      {/* 8.1 Student Enrollment */}
      <Grid size={{ xs: 12 }}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <CardContent>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Typography variant="h6">
                {t("8.1 Student Enrollment")}
              </Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Only first year admission and sanctioned seats, programme-wise and year-wise data to be considered",
                      "Student’s admission to M.Phil./Ph.D., Diploma, Certificate Programmes not to be included",
                    ].map((item, index) => (
                      <li key={index}>{t(item)}</li>
                    ))}
                  </ul>
                }
              />
            </Box>
            <Typography gutterBottom>
              {t(
                "Percentage of students admitted in the first year of various the programmes against the sanctioned seats, during the last three years."
              )}
            </Typography>
            <FormControl fullWidth sx={{ mb: 3 }}>
              <AutoFieldText name={percEnroll.name} value={percEnroll.value} />
            </FormControl>
            <Box sx={{ mb: 3 }}>
              <Typography variant="body1" gutterBottom>
                {t(
                  "8.1.1 Total number students admitted in the first year of various programmes year-wise, during the last three years"
                )}
              </Typography>
              <FinancialYearField
                name={yearsAdmit.name}
                value={yearsAdmit.value}
                option={[
                  "Number of students admitted in the first year of various programmes",
                ]}
                label={t("Academic Year")}
              />
            </Box>
            {/* Year‑wise sanctioned seats */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="body1" gutterBottom>
                {t(
                  "8.1.2 Total number of sanctioned seats in the first year of various programmes year-wise, during the last three years"
                )}
              </Typography>
              <FinancialYearField
                name={yearsSeats.name}
                value={yearsSeats.value}
                option={[
                  "Number of sanctioned seats in the first year of various programmes",
                ]}
                label={t("Academic Year")}
              />
            </Box>
            <Box>
              <Box sx={{ display: "flex", mt: 2 }}>
                <Typography>{t("Supporting Document")}</Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "List of students admitted against Sanctioned seats (intake), programme wise certified by the competent authority",
                        "Approvals of sanctioned strength for admission",
                      ].map((item, index) => (
                        <li key={index}>{t(item)}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              {form2Student1Doc.value.map((item, idx) => (
                <Box
                  key={idx}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    mb: 2,
                    position: "relative",
                  }}
                >
                  <SuportingDocument
                    QuestionId={"8.1"}
                    nameFile={`form2Student1Doc[${idx}].fileId`}
                    namepreviewUrl={`form2Student1Doc[${idx}].previewUrl`}
                    namePurpose={`form2Student1Doc[${idx}].purpose`}
                    value={item.fileId}
                    acceptedFileTypes=".pdf"
                    maxFileSizeMB={10}
                    title="Choose a file"
                    placeholder="Choose a file"
                    onChange={(file) => {
                      const updated = form2Student1Doc.value.map((d, i) =>
                        i === idx ? { ...d, fileItem: file } : d
                      );
                      dispatch(saveStep({ form2Student1Doc: updated }));
                    }}
                    onDescriptionChange={(desc) => {
                      const updated = form2Student1Doc.value.map((d, i) =>
                        i === idx ? { ...d, discription: desc } : d
                      );
                      dispatch(saveStep({ form2Student1Doc: updated }));
                    }}
                  />
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 8.2 Graduate Progression */}
      <Grid size={{ xs: 12 }}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <CardContent>
            {/* <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Typography variant="h6">
                {t("8.2 Graduate Progression")}
              </Typography>
              <HelpTooltip
                title={t(
                  "Random 5% sample (system generated) graduates progression under three categories will be asked for validation"
                )}
              />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t("8.2 Graduate Progression")}
                </Typography>
                <HelpTooltip
                  title={t(
                    "Random 5% sample (system generated) graduates progression under three categories will be asked for validation"
                  )}
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"8.2"}
                  attributeType={"autonomous"}
                />
              </Box>
            </Box>
            <Typography gutterBottom>
              {t(
                "Percentage of graduates progressing to higher education/ placement/employment, selfemployment/entrepreneur /research and social work during the last three years."
              )}
            </Typography>
            <FormControl fullWidth sx={{ mb: 3 }}>
              <AutoFieldText name={percGrad.name} value={percGrad.value} />
            </FormControl>
            <Box sx={{ mb: 3 }}>
              <Typography variant="body1" gutterBottom>
                {t(
                  "8.2.1 Number of graduates progressing to higher education/ placement/ employment, self-employment /entrepreneur/ research and social work during the last three years"
                )}
              </Typography>
              <FinancialYearField
                name={yearsGradCount.name}
                value={yearsGradCount.value}
                option={[
                  "Number of graduates who Progressed to higher education and research",
                  "Placed through campus interviews or otherwise",
                  "Entrepreneurs/self-employed / Social workers",
                ]}
              />
            </Box>
            <Box sx={{ mb: 3 }}>
              <Typography variant="body1" gutterBottom>
                {t(
                  "8.2.2 Number of students graduated year-wise, during the last three years"
                )}
              </Typography>
              <FinancialYearField
                name={yearsGradSeats.name}
                value={yearsGradSeats.value}
                option={["Number of students who graduated"]}
              />
            </Box>
            <Box>
              <Box sx={{ display: "flex", mt: 2 }}>
                <Typography>{t("Supporting Document")}</Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "List of students progressing to higher education, certified by the competent authority",
                        "Placement records of the assessment period certified by the competent authority",
                        "List of students who are Selfemployed/ Entrepreneur /self-Practicing certified by the competent authority",
                      ].map((item, index) => (
                        <li key={index}>{t(item)}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              {form2Student2Doc.value.map((item, idx) => (
                <Box
                  key={idx}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    mb: 2,
                    position: "relative",
                  }}
                >
                  <SuportingDocument
                    QuestionId={"1.8"}
                    nameFile={`form2Student2Doc[${idx}].fileId`}
                    namepreviewUrl={`form2Student2Doc[${idx}].previewUrl`}
                    namePurpose={`form2Student2Doc[${idx}].purpose`}
                    value={item.fileId}
                    acceptedFileTypes=".pdf"
                    maxFileSizeMB={10}
                    title="Choose a file"
                    placeholder="Choose a file"
                    onChange={(file) => {
                      const updated = form2Student2Doc.value.map((d, i) =>
                        i === idx ? { ...d, fileItem: file } : d
                      );
                      dispatch(saveStep({ form2Student2Doc: updated }));
                    }}
                    onDescriptionChange={(desc) => {
                      const updated = form2Student2Doc.value.map((d, i) =>
                        i === idx ? { ...d, discription: desc } : d
                      );
                      dispatch(saveStep({ form2Student2Doc: updated }));
                    }}
                  />
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 8.3 Awards/Prizes/Recognitions */}
      <Grid size={{ xs: 12 }}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <CardContent>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Typography variant="h6">
                {t(
                  "8.3 Awards/Prizes/Recognitions in curricular and extended curricular areas."
                )}
              </Typography>
              <HelpTooltip
                title={t(
                  "Only awards received from or in collaboration with universities, government and certified associations to be considered"
                )}
              />
            </Box>
            <Grid container direction={"column"}>
              <Grid>
                <Typography>
                  {t(
                    "8.3.1 Number of external academic awards and recognitions received by the students during the last three years"
                  )}
                </Typography>
                {/* 8.3.1 academic awards */}
                <FormControl sx={{ mb: 3 }}>
                  <InputTextField
                    name={awardAcad.name}
                    value={awardAcad.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
              <Grid>
                <Typography>
                  {t(
                    "8.3.2 Number of external awards/ medals for extended curricular activities and sports at Inter-University/State/National events for students during the last three years"
                  )}
                </Typography>
                {/* 8.3.2 sports & extended curricular */}
                <FormControl sx={{ mb: 3 }}>
                  <InputTextField
                    name={form2Student31.name}
                    value={form2Student31.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
              <Grid>
                <Box>
                  <Box sx={{ display: "flex", mt: 2 }}>
                    <Typography>{t("Supporting Document")}</Typography>
                    <HelpTooltip
                      title={t(
                        "Certified copies of the academic awards, medals, letters, recognitions and certificates received by the students"
                      )}
                    />
                  </Box>
                  {form2Student3Doc.value.map((item, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        mb: 2,
                        position: "relative",
                      }}
                    >
                      <SuportingDocument
                        QuestionId={"1.8"}
                        nameFile={`form2Student3Doc[${idx}].fileId`}
                        namepreviewUrl={`form2Student3Doc[${idx}].previewUrl`}
                        namePurpose={`form2Student3Doc[${idx}].purpose`}
                        value={item.fileId}
                        acceptedFileTypes=".pdf"
                        maxFileSizeMB={10}
                        title="Choose a file"
                        placeholder="Choose a file"
                        onChange={(file) => {
                          const updated = form2Student3Doc.value.map((d, i) =>
                            i === idx ? { ...d, fileItem: file } : d
                          );
                          dispatch(saveStep({ form2Student3Doc: updated }));
                        }}
                        onDescriptionChange={(desc) => {
                          const updated = form2Student3Doc.value.map((d, i) =>
                            i === idx ? { ...d, discription: desc } : d
                          );
                          dispatch(saveStep({ form2Student3Doc: updated }));
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 8.4 Learning Experience */}
      <Grid size={{ xs: 12 }}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <CardContent>
            {/* <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Typography variant="h6">
                {t(
                  "8.4 Learning Experience (Student and Alumni Feedback survey)"
                )}
              </Typography>
              <HelpTooltip title="Refer to ANNEXURE - II for survey guidelines" />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t(
                    "8.4 Learning Experience (Student and Alumni Feedback survey)"
                  )}
                </Typography>
                <HelpTooltip title="Refer to ANNEXURE - II for survey guidelines" />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"8.4"}
                  attributeType={"autonomous"}
                />
              </Box>
            </Box>
            <Grid container>
              <Grid>
                <Typography>
                  {t(
                    "(Database of all students on roll and alumni during the last three years needs to be prepared as per data template and shared with NAAC along with the online submission of QAF)"
                  )}
                </Typography>
              </Grid>
              <Grid>
                <Box>
                  <Box sx={{ display: "flex", mt: 2 }}>
                    <Typography>{t("Supporting Document")}</Typography>
                    {/* <HelpTooltip title="Upload your curriculum‐3 supporting doc here" /> */}
                  </Box>
                  {form2Student4Doc.value.map((item, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        mb: 2,
                        position: "relative",
                      }}
                    >
                      <SuportingDocument
                        QuestionId={"1.8"}
                        nameFile={`form2Student4Doc[${idx}].fileId`}
                        namepreviewUrl={`form2Student4Doc[${idx}].previewUrl`}
                        namePurpose={`form2Student4Doc[${idx}].purpose`}
                        value={item.fileId}
                        acceptedFileTypes=".pdf"
                        maxFileSizeMB={10}
                        title="Choose a file"
                        placeholder="Choose a file"
                        onChange={(file) => {
                          const updated = form2Student4Doc.value.map((d, i) =>
                            i === idx ? { ...d, fileItem: file } : d
                          );
                          dispatch(saveStep({ form2Student4Doc: updated }));
                        }}
                        onDescriptionChange={(desc) => {
                          const updated = form2Student4Doc.value.map((d, i) =>
                            i === idx ? { ...d, discription: desc } : d
                          );
                          dispatch(saveStep({ form2Student4Doc: updated }));
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default StudentOutcomesATC;
