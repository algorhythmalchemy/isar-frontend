import React, { useEffect } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import { useField, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";

import HelpTooltip from "@/components/InputFields/HelpTool";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";

import { getLearningTeaching } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import { useDispatch } from "react-redux";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const LearningAndTeachingTEAFC = ({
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

  const [form5InternalAssessment, errorForm5InternalAssessment] = useField(
    "form5InternalAssessment"
  );
  const [form5FieldEngagement, errorForm5FieldEngagement] = useField(
    "form5FieldEngagement"
  );
  const [form5FieldEngagement1, errorForm5FieldEngagement1] = useField(
    "form5FieldEngagement1"
  );
  const [form5FieldEngagement2, errorForm5FieldEngagement2] = useField(
    "form5FieldEngagement2"
  );
  const [form5FieldEngagement3, errorForm5FieldEngagement3] = useField(
    "form5FieldEngagement3"
  );
  const [form5FieldEngagement4, errorForm5FieldEngagement4] = useField(
    "form5FieldEngagement4"
  );
  const [form5FieldEngagement5, errorForm5FieldEngagement5] = useField(
    "form5FieldEngagement5"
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
    getLearningTeaching(InstId, API_VARIANT_TYPE?.TE_COLLEGE)
      .then((res) => {
        if (res) {
          setCountValue(4);

          setFieldValue(
            "form5OtherStrategyDetails",
            res?.pedagogicalApproachesDto?.otherStrategyDetails
          );
          setFieldValue(
            "form5Strategy",
            res?.pedagogicalApproachesDto?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );
          setFieldValue(
            "form5EffectiveUses",
            res?.learningManagementSystemDto?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          setFieldValue(
            "form5LearningDiversitySupport",
            res?.learningDiversitySupportDto?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          setFieldValue(
            "form5InternalAssessment",
            res?.internalAssessmentDto?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );
          setFieldValue(
            "form5FieldEngagement",
            res?.fieldEngagementDto?.preInternshipActivities?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );
          setFieldValue(
            "form5FieldEngagement1",
            res?.fieldEngagementDto?.internshipPlanning?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );
          setFieldValue(
            "form5FieldEngagement2",
            res?.fieldEngagementDto?.interneeEngagement?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );
          setFieldValue(
            "form5FieldEngagement3",
            res?.fieldEngagementDto?.internshipPerformanceAssessment?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );
          setFieldValue(
            "form5FieldEngagement4",
            res?.fieldEngagementDto?.comprehensiveInternAppraisal?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );
          setFieldValue(
            "form5FieldEngagement5",
            res?.capacityBuildingAndSkillEnhancementDto?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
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
                  5.1.1 Student centered Teaching-learning strategies include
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
                    "Group- teaching and learning",
                    "Individualized /self study / notional learning",
                    "Peer teaching",
                    "Problem solving/ Experiential learning",
                    "Micro-teaching /Simulation teaching /Internships / Constructivist learning opportunities",
                    "Any other please specify",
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
                    "Sharing teaching materials",
                    "Discussion forum and chat rooms",
                    "Submission of Assignments",
                    "Assessment of outcomes",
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

      {/* 5.3 Catering to Learning Diversity */}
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
                5.3 Catering to Learning Diversity
              </Typography>
              {/* <HelpTooltip title="Select all that apply" /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  5.3.1 Mechanisms are in place to honour and address student
                  diversities
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["5.3"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form5LearningDiversitySupport"
                  value={form5LearningDiversitySupport.value}
                  options={[
                    "Identification of learner profile",
                    "Mentoring/ Academic Counselling",
                    "Peer Feedback/Tutoring",
                    "Remedial Learning Engagement/ smaller group specified learning opportunities",
                    "Enrichment courses",
                    "Bridge Courses",
                    "Multilingual teaching learning process",
                    "Formal identification of learning needs",
                    "Providing textbooks / reference books in Bhartiya Bhashas",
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

      {/* 5.4 Internal Assessment */}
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
              <Typography variant="h6">5.4 Internal Assessment</Typography>
              {/* <HelpTooltip title="Select all that apply" /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  5.4.1 Mechanisms of internal assessment is transparent robust
                  and time bound; Institution adopts the following in internal
                  evaluation
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["5.4"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form5InternalAssessment"
                  value={form5InternalAssessment.value}
                  options={[
                    "Display of internal assessment marks before the term end examination",
                    "Timely feedback on individual/group performance",
                    "Provision of improvement opportunities",
                    "Internal assessment Grievance Redressal System",
                    "Assessment aligned with PLOs and CLOs",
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

      {/* 5.5 Field-Engagement / Internship: pre, during and
post */}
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
                5.5 Field-Engagement / Internship: pre, during and post
              </Typography>
              {/* <HelpTooltip title="Select all that apply" /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  5.5.1 Students go through a set of activities before during
                  and after school- based skill development including practice
                  teaching, field engagement, practical modules and internship
                  which encompasses certain significant skills and competencies
                  such as
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["5.5"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form5FieldEngagement"
                  value={form5FieldEngagement.value}
                  options={[
                    "Formulating learning outcomes",
                    "Content mapping",
                    "Lesson planning/ Individualized Education Plans (IEP)",
                    "Explanations of templates / SOPs",
                    "Demo lessons / Guided lessons",
                    "Development of communication skills",
                    "Pre lesson class observations",
                    "Development of teaching skills",
                    "Assessing student learning",
                    "Mobilizing relevant and varied learning resources",
                    "ICT integrated learning and teaching",
                  ]}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  5.5.2 Internship programme is systematically planned with
                  necessary preparedness
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["5.5"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form5FieldEngagement1"
                  value={form5FieldEngagement1.value}
                  options={[
                    "Selection/identification of schools for internship:participative/on request / MOU with schools",
                    "Orientation to school principal/teachers",
                    "Orientation to students going for internship",
                    "Defining role of teachers of the institution and school supervisors",
                    "Streamlining mode/s of assessment of student performance",
                    "Exposure to variety of school set ups in terms of boards / public – private / special – inclusive / co-ed, etc.",
                    "Regular monitoring by faculty",
                    "Assessment of student performance by a team from school and college",
                  ]}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  5.5.3 Range of internee engagement during internship consists
                  of
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["5.5"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form5FieldEngagement2"
                  value={form5FieldEngagement2.value}
                  options={[
                    "Classroom teaching",
                    "Mentoring",
                    "Time-table preparation",
                    "Student counselling",
                    "PTA meetings",
                    "Assessment of student learning – home assignments and tests",
                    "Organizing academic and cultural events",
                    "Maintaining documents",
                    " Administrative responsibilities-experience/exposure",
                    "Preparation of progress reports",
                    "Extended curricular activities like cultural,social events / clubs / celebrations",
                    "Sports and games",
                  ]}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  5.5.4 Performance of students during internship is  Sample
                  time-table assessed by the institution in terms of
                  observations prepared by of different persons such as
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["5.5"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form5FieldEngagement3"
                  value={form5FieldEngagement3.value}
                  options={[
                    "Self",
                    "Peers(fellow interns)",
                    "Teachers / School* Teachers",
                    "Principal / School* Principal",
                    "PTA meetings",
                    "B.Ed Students / School*Students(* ‘Schools’ to be read as “TEIs” for PG programmes)",
                  ]}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  5.5.5 Comprehensive appraisal of interns’ by each of the
                  performance is in place. The criteria used for selected
                  persons assessment include
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["5.5"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form5FieldEngagement4"
                  value={form5FieldEngagement4.value}
                  options={[
                    "Effectiveness in class room teaching",
                    "Competency acquired in evaluation process in schools",
                    "Involvement in various activities of schools",
                    "Regularity, initiative and commitment",
                    "Adaptation to Understanding of school and its resources",
                    "Planning and preparation for teaching",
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

      {/* 5.6 Capacity Building*/}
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
                5.6 Capacity Building and Skill Enhancement A range of capacity
                building and skill enhancement initiatives are undertaken by the
                institution such as
              </Typography>
              {/* <HelpTooltip title="Select all that apply" /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["5.6"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form5FieldEngagement5"
                  value={form5FieldEngagement5.value}
                  options={[
                    "Career Counselling including focus on job search strategies, CV writing, interview skills",
                    "Gender sensitivity in classroom",
                    "Communicating with persons of different disabilities: Braille, Sign language and Speech training",
                    "E-content development",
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
    </Grid>
  );
};

export default LearningAndTeachingTEAFC;
