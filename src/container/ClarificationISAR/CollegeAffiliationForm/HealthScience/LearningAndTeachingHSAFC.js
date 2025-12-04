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
import FormControl from "@mui/material/FormControl";
import InputTextField from "@/components/InputFields/InputTextField";
import FormHelperText from "@mui/material/FormHelperText";
import { useDispatch } from "react-redux";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const LearningAndTeachingHSAFC = ({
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

  const [form5HolisticApproach, errorForm5HolisticApproach] = useField(
    "form5HolisticApproach"
  );

  const [form5InternshipDataYearsCount, errorForm5InternshipDataYearsCount] =
    useField("form5InternshipDataYearsCount");
  const [
    form5InternshipSupportingDocument,
    errorForm5InternshipSupportingDocument,
  ] = useField("form5InternshipSupportingDocument");

  const [form5AdvancedStrategiesCount, errorForm5AdvancedStrategiesCount] =
    useField("form5AdvancedStrategiesCount");
  const [form5AdvancedStrategies, errorform5AdvancedStrategies] = useField(
    "form5AdvancedStrategies"
  );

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
    getLearningTeaching(InstId, API_VARIANT_TYPE?.HS_COLLEGE)
      .then((res) => {
        if (res) {
          setCountValue(4);

          setFieldValue(
            "form5OtherStrategyDetails",
            res?.pedagogicalApproaches?.basicStrategies?.otherStrategyDetails
          );
          setFieldValue(
            "form5Strategy",
            res?.pedagogicalApproaches?.basicStrategies?.supportingDocuments?.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          setFieldValue(
            "form5AdvancedStrategiesCount",
            res?.pedagogicalApproaches?.advancedStrategies
              ?.interDisciplinaryCourseCount
          );

          setFieldValue(
            "form5AdvancedStrategies",

            res?.pedagogicalApproaches?.advancedStrategies?.supportingDocuments?.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          setFieldValue(
            "form5HolisticApproach",

            res?.holisticAndExperientialLearning?.holisticApproach?.supportingDocuments?.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          setFieldValue("form5InternshipDataYearsCount", [
            res?.holisticAndExperientialLearning?.internshipData
              ?.numberOfStudents,
          ]);
          setFieldValue(
            "form5InternshipSupportingDocument",
            res?.holisticAndExperientialLearning?.internshipData
              ?.supportingDocuments !== null &&
              res?.holisticAndExperientialLearning?.internshipData
                ?.supportingDocuments?.length > 0
              ? res?.holisticAndExperientialLearning?.internshipData
                  ?.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    optionId: "",
                    questionId: "5.3.2",
                    previewUrl: "",
                  },
                ]
          );

          setFieldValue(
            "form5EffectiveUses",
            res?.learningManagementSystem?.supportingDocuments?.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form5LearningDiversitySupport",
            res?.learningDiversitySupport?.supportingDocuments?.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue("form5ResultToDegreeDays", [
            res?.ojtAndInternships?.data != null
              ? res.ojtAndInternships.data
              : { year1: "", year2: "", year3: "" },
          ]);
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
                    "Individual learning/self-study",
                    "Bedside learning",
                    "Peer teaching",
                    "Technology-based learning",
                    "Problem-based Learning",
                    "Evidence-based medicine and practice through appropriate incorporation of e- resource ",
                    "Community-based learning",
                    t("Any other, please specify"),
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>

          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                5.1.2 Clinical Enrichment Approaches
              </Typography>
              {/* <HelpTooltip title="Select all that apply" /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  Number of non-credit (Value-added courses outside the
                  curriculum) courses offered during the last three years.
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorForm5AdvancedStrategiesCount.touched &&
                      errorForm5AdvancedStrategiesCount.error
                  )}
                >
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["5.1"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form5AdvancedStrategiesCount.name}
                    value={form5AdvancedStrategiesCount.value}
                  />
                </FormControl>
              </Grid>
            </Grid>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  5.1.2.2. Institute effectively facilitates special
                  competencies in the training of the learners in all its
                  programme relating to:
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["5.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form5AdvancedStrategies"
                  value={form5AdvancedStrategies.value}
                  otherDetailsName="form5OtherStrategyDetails"
                  options={[
                    "Attitude, Ethics Communication and Humanities",
                    "Interdisciplinary and trans-disciplinary knowledge and skills",
                    "Clinical clerkship (learner doctor method of clinical training) to expose every learner to all aspects of clinical car ",
                    "Knowledge and complementary role of Indian System of Medicine in healthcare",
                    t("None of the above"),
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
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  5.3 Holistic and Experiential Learning
                </Typography>
                <HelpTooltip title="Relevant proof showing timely handing over of degree certificates" />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"5.3"}
                  attributeType={"affiliated"}
                />
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Typography variant="h6">
                5.3.1 Holistic Approach to Healthcare
              </Typography>
            </Grid>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  The institute seamlessly integrates cross-cutting issues
                  relevant to the professional development of the learner by
                  incorporating
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["5.3"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form5HolisticApproach"
                  value={form5HolisticApproach.value}
                  options={[
                    "Foundation course",
                    "Integration of various specialties for a holistic approach to healthcare",
                    "Early Clinical Exposure in hospital and community settings",
                    "Elective courses in Intra-disciplinary, Inter- disciplinary and trans-disciplinary domains (AI, ML, IOT, 3D Printing, Computational Biology, Robotics etc.)",
                    "Opportunities for community-based learning (eg. FAP, DRP)",
                    t("None of the above"),
                  ]}
                />
              </Grid>
            </Grid>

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
                  5.3.2.1 Number of students undertaking projects, internships,
                  and on-the-job- training (OJT) year-wise during the last three
                  years
                </Typography>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["5.3"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form5InternshipDataYearsCount.name}
                  value={form5InternshipDataYearsCount.value}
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

                {form5InternshipSupportingDocument.value.map((item, idx) => (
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
                      QuestionId={"5.3.2"}
                      namepreviewUrl={`form5InternshipSupportingDocument[${idx}].previewUrl`}
                      namePurpose={`form5InternshipSupportingDocument[${idx}].purpose`}
                      nameFile={`form5InternshipSupportingDocument[${idx}].fileId`}
                      value={item.fileId}
                      acceptedFileTypes=".xlsx,.xls"
                      maxFileSizeMB={2}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                    />

                    {form5InternshipSupportingDocument.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["5.3"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() =>
                          handleRemove("form5InternshipSupportingDocument", idx)
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx ===
                      form5InternshipSupportingDocument.value.length - 1 &&
                      form5InternshipSupportingDocument.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["5.3"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd(
                              "form5InternshipSupportingDocument",
                              "5.3.2"
                            )
                          }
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
                    "Remedial Teaching",
                    "Bridge Courses",
                    "Language Proficiency Courses",
                    "Teaching and writing examinations in Bharatiya Bhashas",
                    "Providing textbooks in Bharatiya Bhashas",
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

export default LearningAndTeachingHSAFC;
