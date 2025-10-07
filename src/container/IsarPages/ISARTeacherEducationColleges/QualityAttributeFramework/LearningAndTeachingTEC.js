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
// import HelpTooltip from "@/components/InputFields/HelpTool";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";

import { getLearningTeaching } from "../ISARTecAPIServices";

import { useAuth } from "@/context/AuthContext";
// import SupportingDocument from "@/components/InputFields/SuportingDocument";
import { getAllDataFormNew } from "@/lib/axiosApiServices";
const LearningAndTeachingTEC = ({ setCountValue }) => {
  const { t } = useTranslation();
  const { userInfo } = useAuth();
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

  const [form5InternalAssessment] = useField("form5InternalAssessment");
  const [form5InternshipActivities] = useField("form5InternshipActivities");
  const [form5InternshipPlanning] = useField("form5InternshipPlanning");
  const [form5InternshipEngagement] = useField("form5InternshipEngagement");
  const [form5InternshipPerformanceAssessment] = useField(
    "form5InternshipPerformanceAssessment"
  );
  const [form5InternshipAppraisalCriteria] = useField(
    "form5InternshipAppraisalCriteria"
  );
  const [form5CapacityBuilding] = useField("form5CapacityBuilding");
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
  }, [InstId]);

  const fetchLearningAndTeaching = () => {
    getAllDataFormNew(InstId, 5)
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
          setFieldValue(
            "form5InternalAssessment",
            res?.internalAssessment?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );
          setFieldValue(
            "form5InternshipActivities",
            res?.internshipActivities?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );
          setFieldValue(
            "form5InternshipPlanning",
            res?.internshipPlanning?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );
          setFieldValue(
            "form5InternshipEngagement",
            res?.internshipEngagement?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );
          setFieldValue(
            "form5InternshipPerformanceAssessment",
            res?.internshipPerformanceAssessment?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );
          setFieldValue(
            "form5InternshipAppraisalCriteria",
            res?.internshipAppraisalCriteria?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );
          setFieldValue(
            "form5CapacityBuilding",
            res?.capacityBuilding?.supportingDocuments.map((item) => ({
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
            res?.ojtAndInternships?.supportingDocuments || [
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
                  {t("Teaching-learning strategies include")}
                </Typography>
                <MultiSelectCheckboxField
                  name="form5Strategy"
                  value={form5Strategy.value}
                  otherDetailsName="form5OtherStrategyDetails"
                  options={[
                    t("Group- teaching and learning"),
                    t("Individualized /self study / notional learning"),
                    t("Peer teaching"),
                    t("Problem solving/ Experiential learning"),
                    t(
                      "Micro-teaching /Simulation teaching /Internships / Constructivist learning opportunities"
                    ),
                    t("Any other, please specify"),
                  ]}
                />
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
              {/* <HelpTooltip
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
              /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  Effective use of the Institution’s LMS is reflected through
                  the following:
                </Typography>
                <MultiSelectCheckboxField
                  name="form5EffectiveUses"
                  value={form5EffectiveUses.value}
                  options={[
                    "Sharing teaching materials",
                    "Discussion forum and chat rooms",
                    "Submission of Assignments",
                    "Assessment of outcomes",
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.3 Catering to Learning Diversity */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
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
                  Mechanisms are in place to honour and address student
                  diversities
                </Typography>
                <MultiSelectCheckboxField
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
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.4 Internal Assessment */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">5.4 Internal Assessment</Typography>
              {/* <HelpTooltip title="Select all that apply" /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  Mechanisms of internal assessment is transparent robust and
                  time bound; Institution adopts the following in internal
                  evaluation
                </Typography>
                <MultiSelectCheckboxField
                  name="form5InternalAssessment"
                  value={form5InternalAssessment.value}
                  options={[
                    "Display of internal assessment marks before the term end examination",
                    "Timely feedback on individual/group performance",
                    "Provision of improvement opportunities",
                    "Internal assessment Grievance Redressal System",
                    "Assessment aligned with PLOs and CLOs",
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.5 Field-Engagement / Internship: pre, during and
post */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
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
                  name="form5InternshipActivities"
                  value={form5InternshipActivities.value}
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
                  name="form5InternshipPlanning"
                  value={form5InternshipPlanning.value}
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
                  name="form5InternshipEngagement"
                  value={form5InternshipEngagement.value}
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
                  5.5.4 Performance of students during internship is assessed by
                  the institution in terms of observations prepared by of
                  different persons such as
                </Typography>
                <MultiSelectCheckboxField
                  name="form5InternshipPerformanceAssessment"
                  value={form5InternshipPerformanceAssessment.value}
                  options={[
                    "Self",
                    "Peers(fellow interns)",
                    "Teachers / School* Teachers",
                    "Principal / School* Principal",
                    <>
                      B.Ed Students / School*Students
                      <br />
                      <Typography variant="caption" component="span">
                        (* ‘Schools’ to be read as “TEIs” for PG programmes)
                      </Typography>
                    </>,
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
                  name="form5InternshipAppraisalCriteria"
                  value={form5InternshipAppraisalCriteria.value}
                  options={[
                    "Effectiveness in class room teaching",
                    "Competency acquired in evaluation process in schools",
                    "Involvement in various activities of schools",
                    "Regularity, initiative and commitment",
                    "Adaptation to Understanding of school and its resources",
                    "Planning and preparation for teaching",
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.6 Capacity Building*/}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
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
                  name="form5CapacityBuilding"
                  value={form5CapacityBuilding.value}
                  options={[
                    "Career Counselling including focus on job search strategies, CV writing, interview skills",
                    "Gender sensitivity in classroom",
                    "Communicating with persons of different disabilities: Braille, Sign language and Speech training",
                    "E-content development",
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default LearningAndTeachingTEC;
