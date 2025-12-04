import React, { useEffect } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";

import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

import { useField, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";

import FinancialYearField from "@/components/InputFields/FincialYearField";
import GlobalTemplateDownload from "@/components/GlobalTemplateDownload/GlobalTemplateDownload";
import HelpTooltip from "@/components/InputFields/HelpTool";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import SupportingDocument from "@/components/InputFields/SuportingDocument";

import { getLearningTeaching } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import { useDispatch } from "react-redux";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const LearningAndTeachingAFC = ({
  setCountValue,
  disabled,
  QuestionData,
  SubmitForm,
  Ref,
  FieldId,
}) => {
  const { t } = useTranslation();
  const { userInfo } = useAuth();
  const dispatch = useDispatch();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [form5Strategy, errorForm5Strategy] = useField("form5Strategy");
  const [form5OtherStrategyDetails, errorForm5OtherStrategyDetails] = useField(
    "form5OtherStrategyDetails"
  );
  const [form5EffectiveUses, errorForm5effectiveUses] =
    useField("form5EffectiveUses");
  const [form5LearningDiversitySupport, errorForm5LearningDiversitySupport] =
    useField("form5LearningDiversitySupport");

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

  const fetchLearningAndTeaching = () => {
    getLearningTeaching(InstId, API_VARIANT_TYPE?.AFFILIATE)
      .then((res) => {
        if (res) {
          setCountValue(4);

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
            "form5LearningDiversitySupport",
            res?.learningDiversitySupport?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue("form5ResultToDegreeDays", [
            res?.ojtAndInternships?.data != null
              ? res.ojtAndInternships.data
              : { year1: "", year2: "", year3: "" },
          ]);

          setFieldValue(
            "form5Learning7Doc",
            res?.ojtAndInternships?.supportingDocuments?.length > 0
              ? res.ojtAndInternships.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    questionId: "5.3",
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
              {/* <HelpTooltip title="Select all that apply" /> */}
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
                  name="form5Strategy"
                  value={form5Strategy.value}
                  otherDetailsName="form5OtherStrategyDetails"
                  options={[
                    // t("Collaborative and Cooperative Learning"),
                    t("Individual learning/self-study"),
                    // t("Technology-based learning"),
                    t("Peer teaching"),
                    t("Problem-based Learning"),
                    t("Any other, please specify"),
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
                      t(
                        "Screen shots/Web-link of selected LMS modules should reflect institution name"
                      ),
                      t(
                        "Details of LMS server logbook, virtual labs, and other online learning tools may be sought during verification"
                      ),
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
                  name="form5EffectiveUses"
                  value={form5EffectiveUses.value}
                  options={[
                    t("Sharing teaching materials"),
                    t("Discussion forum and chat rooms"),
                    t("Submission of Assignments"),
                    t("Assessment of outcomes"),
                    t("None of the above"),
                    // t("Blended learning support"),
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

      {/* 5.3 Internships,Projects, etc.  */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="5.3"
          key={"5.3"}
          ref={Ref}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                5.3 Internships,Projects, etc.
              </Typography>
              <HelpTooltip title="Relevant proof showing timely handing over of degree certificates" />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t("5.3 Internships,Projects, etc.")}
                </Typography>
                <HelpTooltip
                  title={t(
                    "Relevant proof showing timely handing over of degree certificates"
                  )}
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"5.3"}
                  attributeType={"affiliated"}
                />
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Typography>
                {t(
                  "Percentage of students undertaking projects, internships and on-the-job-training (OJT) during the last three years"
                )}
              </Typography>
              {/* 5.7.3.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "5.3.1 Number of students undertaking projects, internships and on-the-job-training (OJT) year-wise during the last three years"
                  )}
                </Typography>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["5.3"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form5ResultToDegreeDays.name}
                  value={form5ResultToDegreeDays.value}
                  option={[
                    "Number of students undertaking projects, internships and on-the-job-training (OJT)",
                  ]}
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
                          t(
                            "Academic Calendar attested by the competent authority (Registrar)"
                          ),
                          t(
                            "Reports from Controller of Examination (CoE)/ Registrar Evaluation mentioning the name of the programme, end date of the examination and date of announcement of the results along with the number of days elapsed, for all the programmes for each year of the assessment period"
                          ),
                          t(
                            "Attested copy of Office order regarding examination date and result declaration date year-wise/semester-wise"
                          ),
                          t(
                            "Examination timetable released by the Controller of Examination"
                          ),
                          t(
                            "Notification/Invitation reflecting the date of Convocation held"
                          ),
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
                        QuestionData?.["5.3"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"5.3"}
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
                        disabled={
                          disabled ||
                          QuestionData?.["5.3"]?.review2?.reviewer2Decision !=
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
                            QuestionData?.["5.3"]?.review2?.reviewer2Decision !=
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

      {/* 5.4 Catering to Learning Diversity */}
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
                {t("5.4 Catering to Learning Diversity")}
              </Typography>
              {/* <HelpTooltip title="Select all that apply" /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t("5.4.1 Support for Differential Learning includes")}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["5.4"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form5LearningDiversitySupport"
                  value={form5LearningDiversitySupport.value}
                  options={[
                    t("Remedial Teaching"),
                    t("Bridge Courses"),
                    // t("Advanced Courses"),
                    t("Language Proficiency Courses"),
                    t("Teaching and writing examinations in Bharatiya Bhashas"),
                    t("Providing textbooks in Bharatiya Bhashas"),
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
    </Grid>
  );
};

export default LearningAndTeachingAFC;
