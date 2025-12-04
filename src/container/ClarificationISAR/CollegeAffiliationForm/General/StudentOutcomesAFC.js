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
import InputTextField from "@/components/InputFields/InputTextField";
import SupportingDocument from "@/components/InputFields/SuportingDocument";

import { getStudentOutcomes } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

function StudentOutcomesAFC({
  SubmitForm,
  setCountValue,
  disabled,
  QuestionData,
  Ref,
  FieldId,
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [form8Student1Auto, errorForm8Student1Auto] =
    useField("form8Student1Auto");
  const [form8Student2, errorForm8Student2] = useField("form8Student2");
  const [form8Student3, errorForm8Student3] = useField("form8Student3");
  const [form8Student4Doc, errorForm2Student4Doc] =
    useField("form8Student4Doc");

  const [form8Student5Auto, errorForm8Student5Auto] =
    useField("form8Student5Auto");
  const [form8Student6, errorForm8Student6] = useField("form8Student6");
  const [form8Student7, errorForm8Student7] = useField("form8Student7");
  const [form8Student8Doc, errorForm8Student8Doc] =
    useField("form8Student8Doc");

  const [form8Student9Auto, errorForm8Student9Auto] =
    useField("form8Student9Auto");
  const [form8Student10, errorForm8Student10] = useField("form8Student10");
  const [form8Student11, errorForm8Student11] = useField("form8Student11");
  const [form8Student12Doc, errorForm8Student12Doc] =
    useField("form8Student12Doc");

  const [form8Student13, errorForm8Student13] = useField("form8Student13");
  const [form8Student14, errorForm8Student14] = useField("form8Student14");
  const [form8Student15Doc, errorForm8Student15Doc] =
    useField("form8Student15Doc");

  const [form8Student16Doc, errorForm8Student16Doc] =
    useField("form8Student16Doc");

  const handleAdd = (fieldName, Id) => {
    const currentData = values[fieldName] || [];
    const updatedData = [
      ...currentData,
      { purpose: "", fileId: "", questionId: Id },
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
      fetchStudentOutcomes();
    }
  }, [InstId, FieldId]);

  const fetchStudentOutcomes = () => {
    getStudentOutcomes(InstId, API_VARIANT_TYPE?.AFFILIATE)
      .then((res) => {
        if (res) {
          setCountValue(5);

          setFieldValue(
            "form8Student2",

            res?.studentEnrollment?.studentsAdmitted != null
              ? [res?.studentEnrollment?.studentsAdmitted]
              : [{ year1: "", year2: "", year3: "" }]
          );

          setFieldValue(
            "form8Student3",
            res?.studentEnrollment?.sanctionedSeats != null
              ? [res?.studentEnrollment?.sanctionedSeats]
              : [{ year1: "", year2: "", year3: "" }]
          );

          setFieldValue(
            "form8Student4Doc",
            res?.studentEnrollment?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "8.1", previewUrl: "" },
            ]
          );

          setFieldValue(
            "form8Student6",

            res?.passPercentage?.studentsPassed != null
              ? [res?.passPercentage?.studentsPassed]
              : [{ year1: "", year2: "", year3: "" }]
          );

          setFieldValue(
            "form8Student7",
            res?.passPercentage?.studentsGraduated != null
              ? [res?.passPercentage?.studentsGraduated]
              : [{ year1: "", year2: "", year3: "" }]
          );

          setFieldValue(
            "form8Student8Doc",
            res?.passPercentage?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "8.1", previewUrl: "" },
            ]
          );

          setFieldValue(
            "form8Student10",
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
            "form8Student11",
            res?.graduateProgression?.studentsGraduated != null
              ? [res?.graduateProgression?.studentsGraduated]
              : [{ year1: "", year2: "", year3: "" }]
          );

          setFieldValue(
            "form8Student12Doc",
            res?.graduateProgression?.supportingDocuments || [
              {
                purpose: "",
                fileId: "",
                questionId: "8.3",
                previewUrl: "",
              },
            ]
          );

          setFieldValue(
            "form8Student13",
            res?.awardsAndRecognitions?.academicAwardsCount
          );

          setFieldValue(
            "form8Student14",
            res?.awardsAndRecognitions?.curricularAndSportsAwardsCount
          );

          setFieldValue(
            "form8Student15Doc",
            res?.awardsAndRecognitions?.supportingDocuments || [
              {
                purpose: "",
                fileId: "",
                questionId: "8.4",
                previewUrl: "",
              },
            ]
          );

          setFieldValue(
            "form8Student16Doc",
            res?.learningExperienceSurvey?.supportingDocuments || [
              {
                purpose: "",
                fileId: "",
                questionId: "8.5",
                previewUrl: "",
              },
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
                      t(
                        "Only first year admission and sanctioned seats, programme-wise and year-wise data to be considered"
                      ),
                      t(
                        "Student’s admission to M.Phil./Ph.D., Diploma, Certificate Programmes not to be included"
                      ),
                    ].map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                }
              />
            </Box>
            {/* % admitted */}
            <FormControl fullWidth sx={{ mb: 3 }}>
              <AutoFieldText
                name={form8Student1Auto.name}
                value={form8Student1Auto.value}
              />
            </FormControl>
            {/* Year‑wise admitted */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="body1" gutterBottom>
                {t(
                  "8.1.1 Total number students admitted in the first year of various programmes year-wise, during the last three years"
                )}
              </Typography>
              <FinancialYearField
                disabled={
                  disabled ||
                  QuestionData?.["8.1"]?.review2?.reviewer2Decision !=
                    "rejected"
                }
                name={form8Student2.name}
                value={form8Student2.value}
                option={[
                  "Number of students admitted in the first year of various programmes",
                ]}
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
                name={form8Student3.name}
                value={form8Student3.value}
                option={[
                  "Number of sanctioned seats in the first year of various programmes",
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
                        t(
                          "List of students admitted against Sanctioned seats (intake), programme wise certified by the competent authority"
                        ),
                        t("Approvals of sanctioned strength for admission"),
                      ].map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  }
                />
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
                      QuestionData?.["8.1"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    QuestionId={"3.4"}
                    nameFile={`form8Student4Doc[${idx}].fileId`}
                    namepreviewUrl={`form8Student4Doc[${idx}].previewUrl`}
                    namePurpose={`form8Student4Doc[${idx}].purpose`}
                    value={item.fileItem}
                    acceptedFileTypes=".pdf,.xls,.xlsx"
                    maxFileSizeMB={10}
                    title="Choose a file"
                    placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                    onChange={(file) => {
                      const updated = form8Student4Doc.value.map((d, i) =>
                        i === idx ? { ...d, fileItem: file } : d
                      );
                      dispatch(saveStep({ form8Student4Doc: updated }));
                    }}
                    onDescriptionChange={(desc) => {
                      const updated = form8Student4Doc.value.map((d, i) =>
                        i === idx ? { ...d, discription: desc } : d
                      );
                      dispatch(saveStep({ form8Student4Doc: updated }));
                    }}
                  />

                  {form8Student4Doc.value.length > 1 && (
                    <IconButton
                      size="small"
                      onClick={() => handleRemove("form8Student4Doc", idx)}
                      sx={{ ml: 1, color: "error.main" }}
                      aria-label="Remove this document"
                    >
                      <DeleteOutlineOutlinedIcon fontSize="small" />
                    </IconButton>
                  )}

                  {idx === form8Student4Doc.value.length - 1 &&
                    form8Student4Doc.value.length < 5 && (
                      <IconButton
                        size="small"
                        onClick={() => handleAdd("form8Student4Doc", "3.4")}
                        sx={{ color: "#162F6A", ml: 1 }}
                        aria-label="Add another document"
                      >
                        <AddIcon fontSize="small" />
                      </IconButton>
                    )}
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

      {/* 8.2 Student Enrollment */}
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
              <Typography variant="h6">8.2 Pass Percentage</Typography>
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
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">{t("8.2 Pass Percentage")}</Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        t(
                          "Only first year admission and sanctioned seats, programme-wise and year-wise data to be considered"
                        ),
                        t(
                          "Student’s admission to M.Phil./Ph.D., Diploma, Certificate Programmes not to be included"
                        ),
                      ].map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"8.2"}
                  attributeType={"affiliated"}
                />
              </Box>
            </Box>
            {/* % admitted */}
            <FormControl fullWidth sx={{ mb: 3 }}>
              <AutoFieldText
                name={form8Student5Auto.name}
                value={form8Student5Auto.value}
              />
            </FormControl>
            {/* Year‑wise admitted */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="body1" gutterBottom>
                {t(
                  "8.2.1 Number of final year students who passed the university examination year-wise during the last three years"
                )}
              </Typography>
              <FinancialYearField
                disabled={
                  disabled ||
                  QuestionData?.["8.2"]?.review2?.reviewer2Decision !=
                    "rejected"
                }
                name={form8Student6.name}
                value={form8Student6.value}
                option={[
                  "Number of final year students who passed the university examination ",
                ]}
              />
            </Box>
            {/* Year‑wise sanctioned seats */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="body1" gutterBottom>
                {t(
                  "8.2.2 Number of final year students who appeared for the university examination year-wise during the last three years"
                )}
              </Typography>
              <FinancialYearField
                disabled={
                  disabled ||
                  QuestionData?.["8.2"]?.review2?.reviewer2Decision !=
                    "rejected"
                }
                name={form8Student7.name}
                value={form8Student7.value}
                option={[
                  "Number of final year students who appeared for the university examination ",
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
                        t(
                          "List of students admitted against Sanctioned seats (intake), programme wise certified by the competent authority"
                        ),
                        t("Approvals of sanctioned strength for admission"),
                      ].map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>

              {form8Student8Doc.value.map((item, idx) => (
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
                    nameFile={`form8Student8Doc[${idx}].fileId`}
                    namepreviewUrl={`form8Student8Doc[${idx}].previewUrl`}
                    namePurpose={`form8Student8Doc[${idx}].purpose`}
                    value={item.fileItem}
                    acceptedFileTypes=".pdf,.xls,.xlsx"
                    maxFileSizeMB={10}
                    title="Choose a file"
                    placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                    onChange={(file) => {
                      const updated = form8Student8Doc.value.map((d, i) =>
                        i === idx ? { ...d, fileItem: file } : d
                      );
                      dispatch(saveStep({ form8Student8Doc: updated }));
                    }}
                    onDescriptionChange={(desc) => {
                      const updated = form8Student8Doc.value.map((d, i) =>
                        i === idx ? { ...d, discription: desc } : d
                      );
                      dispatch(saveStep({ form8Student8Doc: updated }));
                    }}
                  />

                  {form8Student8Doc.value.length > 1 && (
                    <IconButton
                      disabled={
                        disabled ||
                        QuestionData?.["8.2"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      size="small"
                      onClick={() => handleRemove("form8Student8Doc", idx)}
                      sx={{ ml: 1, color: "error.main" }}
                      aria-label="Remove this document"
                    >
                      <DeleteOutlineOutlinedIcon fontSize="small" />
                    </IconButton>
                  )}

                  {idx === form8Student8Doc.value.length - 1 &&
                    form8Student8Doc.value.length < 5 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["8.2"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleAdd("form8Student8Doc", "3.4")}
                        sx={{ color: "#162F6A", ml: 1 }}
                        aria-label="Add another document"
                      >
                        <AddIcon fontSize="small" />
                      </IconButton>
                    )}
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

      {/* 8.3 Graduate Progression */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3 }}
          id="8.3"
          key={"8.3"}
          ref={Ref}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Typography variant="h6">8.3 Graduate Progression</Typography>
              <HelpTooltip title="Random 5% sample (system generated) graduates progression under three categories will be asked for validation" />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t("8.3 Graduate Progression")}
                </Typography>
                <HelpTooltip
                  title={t(
                    "Random 5% sample (system generated) graduates progression under three categories will be asked for validation"
                  )}
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"8.3"}
                  attributeType={"affiliated"}
                />
              </Box>
            </Box>
            {/* % progressing */}
            <FormControl fullWidth sx={{ mb: 3 }}>
              <AutoFieldText
                name={form8Student9Auto.name}
                value={form8Student9Auto.value}
              />
            </FormControl>
            {/* Year‑wise graduated */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="body1" gutterBottom>
                {t(
                  "8.3.1 Number of graduates progressing to higher education/ placement/ employment, self-employment /entrepreneur/ research and social work during the last three years"
                )}
              </Typography>

              <FinancialYearField
                disabled={
                  disabled ||
                  QuestionData?.["8.3"]?.review2?.reviewer2Decision !=
                    "rejected"
                }
                name={form8Student10.name}
                value={form8Student10.value}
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
                {t(
                  "8.3.2 Number of students graduated year-wise, during the last three years"
                )}
              </Typography>
              <FinancialYearField
                disabled={
                  disabled ||
                  QuestionData?.["8.3"]?.review2?.reviewer2Decision !=
                    "rejected"
                }
                name={form8Student11.name}
                value={form8Student11.value}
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
                        t(
                          "List of students progressing to higher education, certified by the competent authority"
                        ),
                        t(
                          "Placement records of the assessment period certified by the competent authority"
                        ),
                        t(
                          "List of students who are Selfemployed/ Entrepreneur /self-Practicing certified by the competent authority"
                        ),
                      ].map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>

              {form8Student12Doc.value.map((item, idx) => (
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
                    nameFile={`form8Student12Doc[${idx}].fileId`}
                    namepreviewUrl={`form8Student12Doc[${idx}].previewUrl`}
                    namePurpose={`form8Student12Doc[${idx}].purpose`}
                    value={item.fileItem}
                    acceptedFileTypes=".pdf,.xls,.xlsx"
                    maxFileSizeMB={10}
                    title="Choose a file"
                    placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                    onChange={(file) => {
                      const updated = form8Student12Doc.value.map((d, i) =>
                        i === idx ? { ...d, fileItem: file } : d
                      );
                      dispatch(saveStep({ form8Student12Doc: updated }));
                    }}
                    onDescriptionChange={(desc) => {
                      const updated = form8Student12Doc.value.map((d, i) =>
                        i === idx ? { ...d, discription: desc } : d
                      );
                      dispatch(saveStep({ form8Student12Doc: updated }));
                    }}
                  />

                  {form8Student12Doc.value.length > 1 && (
                    <IconButton
                      disabled={
                        disabled ||
                        QuestionData?.["8.3"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      size="small"
                      onClick={() => handleRemove("form8Student12Doc", idx)}
                      sx={{ ml: 1, color: "error.main" }}
                      aria-label="Remove this document"
                    >
                      <DeleteOutlineOutlinedIcon fontSize="small" />
                    </IconButton>
                  )}

                  {idx === form8Student12Doc.value.length - 1 &&
                    form8Student12Doc.value.length < 5 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["8.3"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleAdd("form8Student12Doc", "3.4")}
                        sx={{ color: "#162F6A", ml: 1 }}
                        aria-label="Add another document"
                      >
                        <AddIcon fontSize="small" />
                      </IconButton>
                    )}
                </Box>
              ))}
            </Box>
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

      {/* 8.4 Awards/Prizes/Recognitions */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3 }}
          id="8.4"
          key={"8.4"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Typography variant="h6">
                {t(
                  "8.4 Awards/Prizes/Recognitions in curricular and extended curricular areas."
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
                    "8.4.1 Number of external academic awards and recognitions received by the students during the last three years"
                  )}
                </Typography>
                {/* 8.3.1 academic awards */}
                <FormControl sx={{ mb: 3 }}>
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["8.4"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form8Student13.name}
                    value={form8Student13.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
              <Grid>
                <Typography>
                  {t(
                    "8.4.2 Number of external awards/ medals for performance in extended curricular activities and sports at District/University/ Inter university/State/National events for students during the last three years"
                  )}
                </Typography>

                {/* 8.3.2 sports & extended curricular */}
                <FormControl sx={{ mb: 3 }}>
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["8.4"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form8Student14.name}
                    value={form8Student14.value}
                    label={t("Please Enter Number")}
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

                  {form8Student15Doc.value.map((item, idx) => (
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
                        nameFile={`form8Student15Doc[${idx}].fileId`}
                        namepreviewUrl={`form8Student15Doc[${idx}].previewUrl`}
                        namePurpose={`form8Student15Doc[${idx}].purpose`}
                        value={item.fileItem}
                        acceptedFileTypes=".pdf,.xls,.xlsx"
                        maxFileSizeMB={10}
                        title="Choose a file"
                        placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                        onChange={(file) => {
                          const updated = form8Student15Doc.value.map((d, i) =>
                            i === idx ? { ...d, fileItem: file } : d
                          );
                          dispatch(saveStep({ form8Student15Doc: updated }));
                        }}
                        onDescriptionChange={(desc) => {
                          const updated = form8Student15Doc.value.map((d, i) =>
                            i === idx ? { ...d, discription: desc } : d
                          );
                          dispatch(saveStep({ form8Student15Doc: updated }));
                        }}
                      />

                      {form8Student15Doc.value.length > 1 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["8.4"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() => handleRemove("form8Student15Doc", idx)}
                          sx={{ ml: 1, color: "error.main" }}
                          aria-label="Remove this document"
                        >
                          <DeleteOutlineOutlinedIcon fontSize="small" />
                        </IconButton>
                      )}

                      {idx === form8Student15Doc.value.length - 1 &&
                        form8Student15Doc.value.length < 5 && (
                          <IconButton
                            disabled={
                              disabled ||
                              QuestionData?.["8.4"]?.review2
                                ?.reviewer2Decision != "rejected"
                            }
                            size="small"
                            onClick={() =>
                              handleAdd("form8Student15Doc", "3.4")
                            }
                            sx={{ color: "#162F6A", ml: 1 }}
                            aria-label="Add another document"
                          >
                            <AddIcon fontSize="small" />
                          </IconButton>
                        )}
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

      {/* 8.5 Final “Database” section */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3 }}
          id="8.5"
          key={"8.5"}
          ref={Ref}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Typography variant="h6">
                8.5 Learning Experience (Student and Alumni Feedback survey)
              </Typography>
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t(
                    "8.5 Learning Experience (Student and Alumni Feedback survey)"
                  )}
                </Typography>
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"8.5"}
                  attributeType={"affiliated"}
                />
              </Box>
            </Box>
            <Grid container>
              <Grid>
                <Typography>
                  (
                  {t(
                    "Database of all students on roll and alumni during the last three years needs to be prepared as per data template and shared with NAAFC along with the online submission of QAF"
                  )}
                  )
                </Typography>
              </Grid>
              <Grid>
                <Box>
                  <Box sx={{ display: "flex", mt: 2 }}>
                    <Typography>{t("Supporting Document")}</Typography>
                    {/* <HelpTooltip title="Upload your curriculum‐3 supporting doc here" /> */}
                  </Box>

                  {form8Student16Doc.value.map((item, idx) => (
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
                          QuestionData?.["8.5"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        QuestionId={"8.5"}
                        nameFile={`form8Student16Doc[${idx}].fileId`}
                        namepreviewUrl={`form8Student16Doc[${idx}].previewUrl`}
                        namePurpose={`form8Student16Doc[${idx}].purpose`}
                        value={item.fileId}
                        acceptedFileTypes=".xls,.xlsx"
                        maxFileSizeMB={10}
                        title="Choose a file"
                        placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                        onChange={(file) => {
                          const updated = form8Student16Doc.value.map((d, i) =>
                            i === idx ? { ...d, fileItem: file } : d
                          );
                          dispatch(saveStep({ form8Student16Doc: updated }));
                        }}
                        onDescriptionChange={(desc) => {
                          const updated = form8Student16Doc.value.map((d, i) =>
                            i === idx ? { ...d, discription: desc } : d
                          );
                          dispatch(saveStep({ form8Student16Doc: updated }));
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              </Grid>
            </Grid>
            {QuestionData?.["8.5"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`8.questions[8.5]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["8.4"]?.review2?.reviewer2Message
                  }
                  groupId="c"
                  sectionId="8"
                  questionId="8.5"
                />
              )}

            {QuestionData?.["8.5"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["8.5"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["8.5"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}

export default StudentOutcomesAFC;
