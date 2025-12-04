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
import SupportingDocument from "@/components/InputFields/SuportingDocument";

import { getStudentOutcomes } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const StudentOutcomesCEATC = ({
  SubmitForm,
  setCountValue,
  disabled,
  QuestionData,
  Ref,
  FieldId,
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [form8Student1, errorForm8Student1] = useField("form8Student1");
  const [form8Student12, errorForm8Student12] = useField("form8Student12");
  const [form8Student13, errorForm8Student13] = useField("form8Student13");
  const [form8Student1Doc, errorForm8Student1Doc] =
    useField("form8Student1Doc");

  const [form8Student2, errorForm8Student2] = useField("form8Student2");
  const [form8Student21, errorForm8Student21] = useField("form8Student21");
  const [form8Student23, errorForm8Student23] = useField("form8Student23");
  const [form8Student2Doc, errorForm8Student2Doc] =
    useField("form8Student2Doc");

  const [form8Student24, errorForm8Student24] = useField("form8Student24");
  const [form8Student25, errorForm8Student25] = useField("form8Student25");
  const [form8Student2DocCommunity, errorForm8Student2DocCommunity] = useField(
    "form8Student2DocCommunity"
  );

  const [form8Student3, errorForm8Student3] = useField("form8Student3");
  const [form8Student31, errorForm8Student31] = useField("form8Student31");
  const [form8Student32, errorForm8Student32] = useField("form8Student32");
  const [form8Student3Doc, errorForm8Student3Doc] =
    useField("form8Student3Doc");

  const [form8Student4Doc, errorForm8Student4Doc] =
    useField("form8Student4Doc");

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchStudentOutcomes();
    }
  }, [InstId, FieldId]);

  const fetchStudentOutcomes = () => {
    getStudentOutcomes(InstId, API_VARIANT_TYPE?.CE_AUTO_COLLEGE)
      .then((res) => {
        if (res) {
          setCountValue(4);

          // setFieldValue(
          //   "form8Student1",
          //   res?.studentEnrollment?.studentsEnrollmentPercentage
          // );
          // setFieldValue(
          //   "form8Student2",
          //   res?.graduateProgression?.graduateProgressionPercentage
          // );

          setFieldValue(
            "form8Student12",
            res?.studentEnrollment?.studentsAdmitted != null
              ? [res?.studentEnrollment?.studentsAdmitted]
              : [{ year1: "", year2: "", year3: "" }]
          );

          setFieldValue(
            "form8Student13",
            res?.studentEnrollment?.sanctionedSeats != null
              ? [res?.studentEnrollment?.sanctionedSeats]
              : [{ year1: "", year2: "", year3: "" }]
          );

          setFieldValue(
            "form8Student1Doc",
            res?.studentEnrollment?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "8.1", previewUrl: "" },
            ]
          );

          setFieldValue(
            "form8Student21",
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
            "form8Student23",
            res?.graduateProgression?.studentsGraduated != null
              ? [res?.graduateProgression?.studentsGraduated]
              : [{ year1: "", year2: "", year3: "" }]
          );

          setFieldValue(
            "form8Student2Doc",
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
            "form8Student24",
            res?.graduateProgression?.communityServicePercentage
          );

          setFieldValue(
            "form8Student25",
            res?.graduateProgression?.studentsEmployedInCommunityService != null
              ? [res?.graduateProgression?.studentsEmployedInCommunityService]
              : [{ year1: "", year2: "", year3: "" }]
          );

          setFieldValue(
            "form8Student2DocCommunity",
            res?.graduateProgression?.communityServiceSupportingDocuments || [
              {
                purpose: "",
                fileId: "",
                questionId: "8.2.3",
                previewUrl: "",
              },
            ]
          );
          setFieldValue(
            "form8Student3",
            res?.awardsAndRecognitions?.academicAwardsCount
          );

          setFieldValue(
            "form8Student31",
            res?.awardsAndRecognitions?.curricularAndSportsAwardsCount
          );
          setFieldValue(
            "form8Student32",
            res?.awardsAndRecognitions?.curricularAndSportsAwardsCount
          );

          setFieldValue(
            "form8Student3Doc",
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
            "form8Student4Doc",
            res?.learningExperienceSurvey?.supportingDocuments || [
              {
                purpose: "",
                fileId: "",
                questionId: "8.4",
                previewUrl: "",
              },
              // {
              //   purpose: "",
              //   fileId: "",
              //   questionId: "8.5",
              //   previewUrl: "",
              // },
            ]
          );
        } else {
          console.error("No data found");
        }
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {});
  };

  return (
    <Grid container direction="column" spacing={3}>
      {/* 8.1 Student Enrollment */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3 }}
          id="8.1"
          key={"8.1"}
          ref={Ref}
        >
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
                "8.1.1 Percentage of students admitted in the first year of various the programmes against the sanctioned seats, during the last three years."
              )}
            </Typography>
            <FormControl fullWidth sx={{ mb: 3 }}>
              <AutoFieldText
                name={form8Student1.name}
                value={form8Student1.value}
              />
            </FormControl>
            <Box sx={{ mb: 3 }}>
              <Typography variant="body1" gutterBottom>
                {t(
                  "8.1.1.1 Total number students admitted in the first year of various programmes year-wise, during the last three years"
                )}
              </Typography>
              <FinancialYearField
                disabled={
                  disabled ||
                  QuestionData?.["8.1"]?.review2?.reviewer2Decision !=
                    "rejected"
                }
                name={form8Student12.name}
                value={form8Student12.value}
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
                  "8.1.1.2 Total number of sanctioned seats in the first year of various programmes year-wise, during the last three years"
                )}
              </Typography>
              <FinancialYearField
                disabled={
                  disabled ||
                  QuestionData?.["8.1"]?.review2?.reviewer2Decision !=
                    "rejected"
                }
                name={form8Student13.name}
                value={form8Student13.value}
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
              {form8Student1Doc.value.map((item, idx) => (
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
                      QuestionData?.["8.1"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    QuestionId={"8.1"}
                    nameFile={`form8Student1Doc[${idx}].fileId`}
                    namepreviewUrl={`form8Student1Doc[${idx}].previewUrl`}
                    namePurpose={`form8Student1Doc[${idx}].purpose`}
                    value={item.fileId}
                    acceptedFileTypes=".pdf,.xls,.xlsx"
                    maxFileSizeMB={10}
                    title="Choose a file"
                    placeholder="Choose a file"
                  />
                </Box>
              ))}
            </Box>
            {QuestionData?.["8.1"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`8.questions[8.1]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["8.1"]?.review2?.reviewer2Message
                  }
                  groupId="c"
                  sectionId="8"
                  questionId="8.1"
                />
              )}

            {QuestionData?.["8.1"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["8.1"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["8.1"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 8.2 Graduate Progression */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3 }}
          id="8.2"
          key={"8.2"}
          ref={Ref}
        >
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
                "8.2.1 Percentage of graduates progressing to higher education/ placement/employment, selfemployment/entrepreneur /research and social work during the last three years."
              )}
            </Typography>
            <FormControl fullWidth sx={{ mb: 3 }}>
              <AutoFieldText
                name={form8Student2.name}
                value={form8Student2.value}
              />
            </FormControl>
            <Box sx={{ mb: 3 }}>
              <Typography variant="body1" gutterBottom>
                {t(
                  "8.2.1.1 Number of graduates progressing to higher education/ placement/ employment, self-employment /entrepreneur/ research and social work during the last three years"
                )}
              </Typography>
              <FinancialYearField
                disabled={
                  disabled ||
                  QuestionData?.["8.2"]?.review2?.reviewer2Decision !=
                    "rejected"
                }
                name={form8Student21.name}
                value={form8Student21.value}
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
                  "8.2.1.2 Number of students graduated year-wise, during the last three years"
                )}
              </Typography>
              <FinancialYearField
                disabled={
                  disabled ||
                  QuestionData?.["8.2"]?.review2?.reviewer2Decision !=
                    "rejected"
                }
                name={form8Student23.name}
                value={form8Student23.value}
                option={["Number of students who graduated"]}
              />
            </Box>

            <Box sx={{ mb: 3, mt: 4 }}>
              <Typography variant="h6" gutterBottom>
                {t(
                  "8.2.3 Percentage of students employed in community service and in NGOs"
                )}
              </Typography>
              <AutoFieldText
                name={form8Student24.name}
                value={form8Student24.value}
              />
            </Box>

            <Box sx={{ mb: 3 }}>
              <Typography variant="body1" gutterBottom>
                {t(
                  "8.2.3.1 Number of students employed in community service and in NGOs during the last three years"
                )}
              </Typography>
              <FinancialYearField
                disabled={
                  disabled ||
                  QuestionData?.["8.2"]?.review2?.reviewer2Decision !=
                    "rejected"
                }
                name={form8Student25.name}
                value={form8Student25.value}
                option={[
                  "Number of students employed in community service and in NGOs during the last three years ",
                ]}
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
              {form8Student2Doc.value.map((item, idx) => (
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
                      QuestionData?.["8.2"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    QuestionId={"8.2"}
                    nameFile={`form8Student2Doc[${idx}].fileId`}
                    namepreviewUrl={`form8Student2Doc[${idx}].previewUrl`}
                    namePurpose={`form8Student2Doc[${idx}].purpose`}
                    value={item.fileId}
                    acceptedFileTypes=".pdf,.xls,.xlsx"
                    maxFileSizeMB={10}
                    title="Choose a file"
                    placeholder="Choose a file"
                  />
                </Box>
              ))}
            </Box>
            {QuestionData?.["8.2"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`8.questions[8.2]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["8.2"]?.review2?.reviewer2Message
                  }
                  groupId="c"
                  sectionId="8"
                  questionId="8.2"
                />
              )}

            {QuestionData?.["8.2"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["8.2"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["8.2"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 8.3 Awards/Prizes/Recognitions */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3 }}
          id="8.3"
          key={"8.3"}
          ref={Ref}
        >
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
                    disabled={
                      disabled ||
                      QuestionData?.["8.3"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form8Student3.name}
                    value={form8Student3.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
              <Grid>
                <Typography>
                  {t(
                    "8.3.2 Number of external awards/ medals for performance in extended curricular activities and sports at District/ University/ inter-University / state/ national events for students during the last three years"
                  )}
                </Typography>
                {/* 8.3.2 sports & extended curricular */}
                <FormControl sx={{ mb: 3 }}>
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["8.3"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form8Student31.name}
                    value={form8Student31.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
              <Grid>
                <Typography>
                  {t(
                    "8.3.3 Number of external Awards and Recognitions for community and services areas (eg. Communal harmony, litigation free community, crime free etc.,) received by the students during the last three years. "
                  )}
                </Typography>
                {/* 8.3.3  */}
                <FormControl sx={{ mb: 3 }}>
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["8.3"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form8Student32.name}
                    value={form8Student32.value}
                    // label={"Please Enter Number"}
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
                  {form8Student3Doc.value.map((item, idx) => (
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
                          QuestionData?.["8.3"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        QuestionId={"8.3"}
                        nameFile={`form8Student3Doc[${idx}].fileId`}
                        namepreviewUrl={`form8Student3Doc[${idx}].previewUrl`}
                        namePurpose={`form8Student3Doc[${idx}].purpose`}
                        value={item.fileId}
                        acceptedFileTypes=".pdf,.xls,.xlsx"
                        maxFileSizeMB={10}
                        title="Choose a file"
                        placeholder="Choose a file"
                      />
                    </Box>
                  ))}
                </Box>
              </Grid>
            </Grid>
            {QuestionData?.["8.3"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`8.questions[8.3]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["8.3"]?.review2?.reviewer2Message
                  }
                  groupId="c"
                  sectionId="8"
                  questionId="8.3"
                />
              )}

            {QuestionData?.["8.3"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["8.3"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["8.3"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 8.4 Learning Experience */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3 }}
          id="8.4"
          key={"8.4"}
          ref={Ref}
        >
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
                    "Database of all students on roll and alumni during the last three years needs to be prepared as per data template and shared with NAAC along with the online submission of QAF"
                  )}
                </Typography>
              </Grid>
              <Grid>
                <Box>
                  <Box sx={{ display: "flex", mt: 2 }}>
                    <Typography>{t("Supporting Document")}</Typography>
                    {/* <HelpTooltip title="Upload your curriculum‐3 supporting doc here" /> */}
                  </Box>
                  {form8Student4Doc.value.map((item, idx) => (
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
                          QuestionData?.["8.4"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        QuestionId={"8.4"}
                        nameFile={`form8Student4Doc[${idx}].fileId`}
                        namepreviewUrl={`form8Student4Doc[${idx}].previewUrl`}
                        namePurpose={`form8Student4Doc[${idx}].purpose`}
                        value={item.fileId}
                        acceptedFileTypes=".pdf,.xls,.xlsx"
                        maxFileSizeMB={10}
                        title="Choose a file"
                        placeholder="Choose a file"
                      />
                    </Box>
                  ))}
                </Box>
              </Grid>
            </Grid>
            {QuestionData?.["8.4"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`8.questions[8.4]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["8.4"]?.review2?.reviewer2Message
                  }
                  groupId="c"
                  sectionId="8"
                  questionId="8.4"
                />
              )}

            {QuestionData?.["8.4"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["8.4"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["8.4"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default StudentOutcomesCEATC;
