import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import HelpTooltip from "@/components/InputFields/HelpTool";
import SuportingDocument from "@/components/InputFields/SuportingDocument";
import {
  Box,
  Card,
  CardContent,
  FormControl,
  FormHelperText,
  Grid,
  IconButton,
  Typography,
} from "@mui/material";
import React, { useEffect } from "react";
import { useField, useFormikContext } from "formik";
import AutoFieldText from "@/components/InputFields/AutoFieldText";
import FincialYearField from "@/components/InputFields/FincialYearField";
import InputTextField from "@/components/InputFields/InputTextField";
import FinancialYearField from "@/components/InputFields/FincialYearField";
import { getStudentOutcomes } from "../../ISARUniversity/ISARUniversityAPIServices";
import { useAuth } from "@/context/AuthContext";
import SupportingExcelDocument from "@/components/InputFields/SupportingExcelDocumenet";

function StudentOutcomesForm() {
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [percEnroll, metaPerc] = useField("form2Student1");
  const [yearsAdmit, metaYA] = useField("form2Student12");
  const [yearsSeats, metaYS] = useField("form2Student13");
  const [docsEnroll, metaDocs1] = useField("form2Student1Doc");

  // Section 8.2
  const [percGrad, metaGrad] = useField("form2Student2");
  const [yearsGradCount, metaYG] = useField("form2Student21");
  const [yearsGradSeats, metaYGS] = useField("form2Student23");
  const [docsGrad, metaDocs2] = useField("form2Student2Doc");

  // Section 8.3 awards/prizes
  const [awardAcad, metaA1] = useField("form2Student3");
  const [form2Student31, metaYA3] = useField("form2Student31");
  const [docsAward, metaDocs3] = useField("form2Student3Doc");

  // Final database section
  const [docsDB, metaDocs4] = useField("form2Student4Doc");

  const getDetailsgetStudentOutcomes = async () => {
    try {
      const res = await getStudentOutcomes(InstId);

      setFieldValue("form2Student12", [
        res?.studentEnrollment?.studentsAdmitted,
      ]);

      setFieldValue("form2Student13", [
        res?.studentEnrollment?.sanctionedSeats,
      ]);

      setFieldValue(
        "form2Student1Doc",
        res?.studentEnrollment?.supportingDocuments.length == 0
          ? {}
          : res?.studentEnrollment?.supportingDocuments[0]
      );

      setFieldValue("form2Student21", [
        res?.graduateProgression?.progressionData?.year1,
        res?.graduateProgression?.progressionData?.year2,
        res?.graduateProgression?.progressionData?.year3,
      ]);

      setFieldValue("form2Student23", [
        res?.graduateProgression?.studentsGraduated,
      ]);

      setFieldValue(
        "form2Student2Doc",
        res?.graduateProgression?.supportingDocuments.length == 0
          ? {}
          : res?.graduateProgression?.supportingDocuments[0]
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
        res?.awardsAndRecognitions?.supportingDocuments.length == 0
          ? {}
          : res?.awardsAndRecognitions?.supportingDocuments[0]
      );

      setFieldValue(
        "form2Student4Doc",
        res?.learningExperienceSurvey?.supportingDocuments.length == 0
          ? {}
          : res?.learningExperienceSurvey?.supportingDocuments[0]
      );
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getDetailsgetStudentOutcomes();
  }, []);

  return (
    <Grid container direction="column" spacing={3}>
      {/* 8.1 Student Enrollment */}
      <Grid size={{ xs: 12 }}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <CardContent>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Typography variant="h6">8.1 Student Enrollment</Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Only first year admission and sanctioned seats, programme-wise and year-wise data to be considered",
                      "Student’s admission to M.Phil./Ph.D., Diploma, Certificate Programmes not to be included",
                    ].map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                }
              />
            </Box>
            {/* % admitted */}
            <FormControl
              fullWidth
              error={!!(metaPerc.touched && metaPerc.error)}
              sx={{ mb: 3 }}
            >
              <AutoFieldText name={percEnroll.name} value={percEnroll.value} />
              {metaPerc.touched && metaPerc.error && (
                <FormHelperText>{metaPerc.error}</FormHelperText>
              )}
            </FormControl>
            {/* Year‑wise admitted */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="body1" gutterBottom>
                8.1.1 Total number students admitted in the first year of
                various programmes year-wise, during the last three years
              </Typography>
              <FinancialYearField
                name={yearsAdmit.name}
                value={yearsAdmit.value}
                option={[
                  "Number of students admitted in the first year of various programmes",
                ]}
              />
            </Box>
            {/* Year‑wise sanctioned seats */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="body1" gutterBottom>
                8.1.2 Total number of sanctioned seats in the first year of
                various programmes year-wise, during the last three years
              </Typography>
              <FinancialYearField
                name={yearsSeats.name}
                value={yearsSeats.value}
                option={[
                  "Number of sanctioned seats in the first year of various programmes",
                ]}
              />
            </Box>

            <Box>
              <Box sx={{ display: "flex", mt: 2 }}>
                <Typography>Supporting Document</Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "List of students admitted against Sanctioned seats (intake), programme wise certified by the competent authority",
                        "Approvals of sanctioned strength for admission",
                      ].map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <FormControl
                component="fieldset"
                error={Boolean(metaDocs1.touched && metaDocs1.error)}
              >
                <SuportingDocument
                  namePurpose={`${docsEnroll.name}.purpose`}
                  namepreviewUrl={`${docsEnroll.name}.previewUrl`}
                  nameFile={`${docsEnroll.name}.fileId`}
                  acceptedFileTypes=".pdf"
                  maxFileSizeMB={10}
                  fullWidth
                  title="Choose a file"
                  placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                />
                {metaDocs1.touched && metaDocs1.error && (
                  <FormHelperText>{metaDocs1.error}</FormHelperText>
                )}
              </FormControl>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 8.2 Graduate Progression */}
      <Grid size={{ xs: 12 }}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <CardContent>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Typography variant="h6">8.2 Graduate Progression</Typography>
              <HelpTooltip title="Random 5% sample (system generated) graduates progression under three categories will be asked for validation" />
            </Box>
            {/* % progressing */}
            <FormControl
              fullWidth
              error={!!(metaGrad.touched && metaGrad.error)}
              sx={{ mb: 3 }}
            >
              <AutoFieldText name={percGrad.name} value={percGrad.value} />
              {metaGrad.touched && metaGrad.error && (
                <FormHelperText>{metaGrad.error}</FormHelperText>
              )}
            </FormControl>
            {/* Year‑wise graduated */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="body1" gutterBottom>
                8.2.1 Number of graduates progressing to higher education/
                placement/ employment, self-employment /entrepreneur/ research
                and social work during the last three years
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
            {/* Year‑wise seats (if needed) */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="body1" gutterBottom>
                8.2.2 Number of students graduated year-wise, during the last
                three years
              </Typography>
              <FinancialYearField
                name={yearsGradSeats.name}
                value={yearsGradSeats.value}
                option={["Number of students who graduated"]}
              />
            </Box>

            <Box>
              <Box sx={{ display: "flex", mt: 2 }}>
                <Typography>Supporting Document</Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "List of students progressing to higher education, certified by the competent authority",
                        "Placement records of the assessment period certified by the competent authority",
                        "List of students who are Selfemployed/ Entrepreneur /self-Practicing certified by the competent authority",
                      ].map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <FormControl
                component="fieldset"
                error={Boolean(metaDocs2.touched && metaDocs2.error)}
              >
                <SupportingExcelDocument
                  QuestionId={"8.2"}
                  namePurpose={`${docsGrad.name}.purpose`}
                  namepreviewUrl={`${docsGrad.name}.previewUrl`}
                  nameFile={`${docsGrad.name}.fileId`}
                  acceptedFileTypes=".xlsx,.xls"
                  maxFileSizeMB={2}
                  fullWidth
                  title="Choose a file"
                  placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                />
                {metaDocs2.touched && metaDocs2.error && (
                  <FormHelperText>{metaDocs2.error}</FormHelperText>
                )}
              </FormControl>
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
                8.3 Awards/Prizes/Recognitions in curricular and extended
                curricular areas.
              </Typography>
              <HelpTooltip title="Only awards received from or in collaboration with universities, government and certified associations to be considered" />
            </Box>

            <Grid container direction={"column"}>
              <Grid>
                <Typography>
                  8.3.1 Number of external academic awards and recognitions
                  received by the students during the last three years
                </Typography>
                {/* 8.3.1 academic awards */}
                <FormControl
                  error={!!(metaA1.touched && metaA1.error)}
                  sx={{ mb: 3 }}
                >
                  <InputTextField
                    name={awardAcad.name}
                    value={awardAcad.value}
                  />
                  {metaA1.touched && metaA1.error && (
                    <FormHelperText>{metaA1.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid>
                <Typography>
                  8.3.2 Number of external awards/ medals for extended
                  curricular activities and sports at
                  Inter-University/State/National events for students during the
                  last three years
                </Typography>

                {/* 8.3.2 sports & extended curricular */}
                <FormControl
                  error={!!(metaYA3.touched && metaYA3.error)}
                  sx={{ mb: 3 }}
                >
                  <InputTextField
                    name={form2Student31.name}
                    value={form2Student31.value}
                  />
                  {metaYA3.touched && metaYA3.error && (
                    <FormHelperText>{metaYA3.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid>
                <Box>
                  <Box sx={{ display: "flex", mt: 2 }}>
                    <Typography>Supporting Document</Typography>
                    <HelpTooltip title="Certified copies of the academic awards, medals, letters, recognitions and certificates received by the students" />
                  </Box>
                  <FormControl
                    component="fieldset"
                    error={Boolean(metaDocs3.touched && metaDocs3.error)}
                  >
                    <SuportingDocument
                      namePurpose={`${docsAward.name}.purpose`}
                      nameFile={`${docsAward.name}.fileId`}
                      namepreviewUrl={`${docsAward.name}.previewUrl`}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      fullWidth
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                    />
                    {metaDocs3.touched && metaDocs3.error && (
                      <FormHelperText>{metaDocs3.error}</FormHelperText>
                    )}
                  </FormControl>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* Final “Database” section */}
      <Grid size={{ xs: 12 }}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <CardContent>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Typography variant="h6">
                8.4 Learning Experience (Student and Alumni Feedback survey)
              </Typography>
              <HelpTooltip title="Refer to ANNEXURE - II for survey guidelines" />
            </Box>
            <Grid container>
              <Grid>
                <Typography>
                  (Database of all students on roll and alumni during the last
                  three years needs to be prepared as per data template and
                  shared with NAAC along with the online submission of QAF)
                </Typography>
              </Grid>
              <Grid>
                <Box>
                  <Box sx={{ display: "flex", mt: 2 }}>
                    <Typography>Supporting Document</Typography>
                    {/* <HelpTooltip title="Upload your curriculum‐3 supporting doc here" /> */}
                  </Box>
                  <FormControl
                    component="fieldset"
                    error={Boolean(metaDocs4.touched && metaDocs4.error)}
                  >
                    <SupportingExcelDocument
                      QuestionId={"8.4"}
                      namePurpose={`${docsDB.name}.purpose`}
                      nameFile={`${docsDB.name}.fileId`}
                      namepreviewUrl={`${docsDB.name}.previewUrl`}
                      acceptedFileTypes=".xlsx,.xls"
                      maxFileSizeMB={2}
                      fullWidth
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                    />
                    {metaDocs4.touched && metaDocs4.error && (
                      <FormHelperText>{metaDocs4.error}</FormHelperText>
                    )}
                  </FormControl>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}

export default StudentOutcomesForm;
