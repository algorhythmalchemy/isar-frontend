import React, { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import { useDispatch } from "react-redux";
import { useField, useFormikContext } from "formik";

import CollaborationTable from "@/components/InputFields/CollaborationFieldTable";
import HelpTooltip from "@/components/InputFields/HelpTool";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import NaaCLoader from "@/components/NaaCLoader";

import { getGovernanceAdministration } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const GovernanceAndAdministrationCEATC = ({
  setCountValue,
  disabled,
  QuestionData,
  SubmitForm,
  Ref,
  FieldId,
}) => {
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;
  const [loading, setLoading] = useState(false);

  const collaborationOptions = [
    { collaborationId: "collab_student_exchange", label: "Student exchange" },
    { collaborationId: "collab_faculty_exchange", label: "Faculty exchange" },
    {
      collaborationId: "collab_networking",
      label: "Networking and sharing of resources",
    },
    { collaborationId: "collab_mentorship", label: "Mentorship programmes" },
    { collaborationId: "collab_research", label: "Research Collaboration" },
    {
      collaborationId: "collab_industry_community",
      label: "Industry / Community collaboration",
    },
    {
      collaborationId: "community_services_programs",
      label: "Community & Services collaboration programs with NGO",
    },
    {
      collaborationId: "collaborative_community_service",
      label: "Collaborative  programs for community service",
    },
  ];

  const { values, setFieldValue } = useFormikContext();

  const [form7Field1, errorForm7Field1] = useField("form7Field1");
  const [form7Field2, errorForm7Field2] = useField("form7Field2");
  const [form7Field5, errorForm7Field5] = useField("form7Field5");
  const [form7Field7, errorForm7Field7] = useField("form7Field7");
  const [form7Field8, errorForm7Field8] = useField("form7Field8");
  const [form7Field9, errorForm7Field9] = useField("form7Field9");
  const [form7Field10, errorForm7Field10] = useField("form7Field10");
  const [form7Field11, errorForm7Field11] = useField("form7Field11");

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchGovernanceAndAdministration();
    }
  }, [InstIdm, FieldId]);

  const fetchGovernanceAndAdministration = () => {
    setLoading(true);

    getGovernanceAdministration(InstId, API_VARIANT_TYPE?.CE_AUTO_COLLEGE)
      .then((res) => {
        if (res) {
          setCountValue(8);

          setFieldValue(
            "form7Field1",
            res?.institutionalDevelopmentPlan?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );
          setFieldValue(
            "form7Field2",
            res?.effectiveLeadership?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );
          setFieldValue(
            "form7Field5",
            res?.qualityAssuranceSystem?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form7Field7",
            res?.employeeWelfare?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form7Field7OtherDetails",
            res?.employeeWelfare?.otherWelfareDetails
          );
          setFieldValue(
            "form7Field8",
            res?.effortsForEmployability?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form7Field8OtherDetails",
            res?.effortsForEmployability?.otherEmployabilityDetails
          );

          setFieldValue(
            "form7Field8OtherDetails",
            res?.employeeWelfare?.otherWelfareDetails
          );
          setFieldValue(
            "form7Field9",
            res?.grievanceHandling?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form7Field9OtherDetails",
            res?.grievanceHandling?.otherCellDetails
          );

          setFieldValue(
            "form7Field10",
            res?.egovernance?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form7Field10OtherDetails",
            res?.egovernance?.otherEgovDetails
          );

          setFieldValue(
            "form7Field11",
            res?.collaborations?.collaborationItems
          );
        } else {
          console.error("No data found");
        }
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Grid container direction="column" spacing={3}>
      {loading && <NaaCLoader />}

      {/* 7.1 Institutional Development Plan */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="7.1"
          key={"7.1"}
          ref={Ref}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    {"7.1 Institutional Development Plan"}
                  </Typography>
                  {/* <HelpTooltip title="Inputs on curriculum design received from stakeholders" /> */}
                </Box>
                <Typography variant="body1" gutterBottom>
                  {
                    "7.1.1 The Institution has clearly stated its vision and mission which are aligned with the Institutional Development Plan (IDP) / strategic plan through"
                  }
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form7Field1"
                  value={form7Field1.value}
                  options={[
                    "Stakeholder’s involvement in the formulation of IDP/strategic plan",
                    "Displaying vision and mission and quality policy in various strategic locations, on the website, brochures, and advertisements",
                    "The IDP/ strategic plan along with long- term goals, Operational Goals, clearly defined milestones are widely published and hosted on the institutional website",
                    "Regular Academics and Administrative Audits which re-orient the institutional activities towards the IDP/strategic plan",
                    "Special focus given in IDP for community and services oriented programs and Research ",
                    "None of the above",
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["7.1"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`7.questions[7.1]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["7.1"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="7"
                  questionId="7.1"
                />
              )}

            {QuestionData?.["7.1"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["7.1"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["7.1"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 7.2 Effective Leadership */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="7.2"
          key={"7.2"}
          ref={Ref}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    {"7.2 Effective Leadership"}
                  </Typography>
                  {/* <HelpTooltip title="Inputs on curriculum design received from stakeholders" /> */}
                </Box>
                <Typography variant="body1" gutterBottom>
                  {
                    "7.2.1 Effective leadership is reflected in various Institutional practices through"
                  }
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.2"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form7Field2"
                  value={form7Field2.value}
                  options={[
                    "Adequate representation of stakeholders in decision-making",
                    "Delegation of administrative powers",
                    "Delegation of financial powers",
                    "Effective feedback system",
                    "Inclusion and diversity in leadership (e.g. gender/cadre)",
                    "None of the above",
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["7.2"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`7.questions[7.2]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["7.2"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="7"
                  questionId="7.2"
                />
              )}

            {QuestionData?.["7.2"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["7.2"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["7.2"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
      {/* 7.3 Quality Assurance System */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="7.3"
          key={"7.3"}
          ref={Ref}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    {"7.3 Quality Assurance System"}
                  </Typography>
                  <HelpTooltip
                    title={
                      "Academic Administrative Audit (AAA) to be conducted only by external experts"
                    }
                  />
                </Box>
                <Typography variant="body1" gutterBottom>
                  {
                    "7.3.1 The institution has a dynamic Internal Quality Assurance Cell/System and its facets are"
                  }
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.3"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form7Field5"
                  value={form7Field5.value}
                  options={[
                    "IQAS/IQAC involves all relevant stakeholders",
                    "IQAC/IQAS intertwines its activities with various committees of the institution",
                    "IQAC/IQAS promotes quality through activities such as orientation programmes on institutional quality, seminars, workshops, etc",
                    "Conducts Academic and Administrative Audits by external experts to assess the performance and provide feedback to the system",
                    "Practice of Quality Circles",
                    "None of the above",
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["7.3"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`7.questions[7.3]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["7.3"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="7"
                  questionId="7.3"
                />
              )}

            {QuestionData?.["7.3"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["7.3"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["7.3"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 7.4 Student and Employee Welfare"*/}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="7.4"
          key={"7.4"}
          ref={Ref}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    {"7.4 Student and Employee Welfare"}
                  </Typography>
                  {/* <HelpTooltip title="[Tooltip for Field8]" /> */}
                </Box>
                <Typography variant="body1" gutterBottom>
                  {
                    "7.4.1 The Institution has effective welfare measures for teaching and non-teaching staff which include the following"
                  }
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.4"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form7Field7"
                  value={form7Field7.value}
                  otherDetailsName={"form7Field7OtherDetails"}
                  options={[
                    "Subsidized interest/interest free loans for student and employee welfare",
                    "Provisions/Reservations for employees' dependents in admission",
                    "Health and life insurance schemes",
                    "Support through in-campus infrastructure facilities like in-house crèche, school(s), staff quarters, hospital, and other facilities",
                    "Policy on various types of leave (such as sabbatical and study leave) and academic concessions",
                    "CAS and other promotion avenues for faculty and staff",
                    "Safety audit and resultant maintenance for continuous quality living and ambience",
                    "Scholarships for needy students, freeships/ fee waivers, medical insurance benefits",
                    "Any other, please specify",
                    "None of the above",
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["7.4"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`7.questions[7.4]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["7.4"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="7"
                  questionId="7.4"
                />
              )}

            {QuestionData?.["7.4"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["7.4"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["7.4"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 7.5 Efforts for Employability */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="7.5"
          key={"7.5"}
          ref={Ref}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    {"7.5 Efforts for Employability"}
                  </Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Attendance and sample certificates of selected activities for the claims made may be sought during verification",
                          "Avoid programmes conducted as part of the curriculum",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.5"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form7Field8"
                  value={form7Field8.value}
                  otherDetailsName="form7Field8OtherDetails"
                  options={[
                    "Aptitude development",
                    "Communication development",
                    "Personality development",
                    "Life Skills workshops",
                    "Organizing pooled campus interviews / Job Fair/Placement Drives",
                    "Mentoring/Career counseling for Employability",
                    "Job-Ready Courses",
                    "Any other, please specify",
                    "None of the above",
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["7.5"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`7.questions[7.5]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["7.5"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="7"
                  questionId="7.5"
                />
              )}

            {QuestionData?.["7.5"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["7.5"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["7.5"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 7.6 Grievance Handling */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="7.6"
          key={"7.6"}
          ref={Ref}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    {"7.6 Grievance Handling"}
                  </Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Reports of the management of grievances from the concerned committee/Cell may be sought",
                          "The mechanism of redressal document to be uploaded and should be available as a document and preferably hosted on the HEI’s website",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                <Typography variant="body1" gutterBottom>
                  {
                    "7.6.1 The Institution has the following redressal cells to resolve grievances"
                  }
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.6"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form7Field9"
                  value={form7Field9.value}
                  otherDetailsName="form7Field9OtherDetails"
                  options={[
                    "Complaints committee",
                    "Anti-Ragging Cell",
                    "Grievance redressal Cell",
                    "Access to e-Samadhan portal",
                    "Equal Opportunity like SC/ST,OBC/Minority cells, etc",
                    "Any other, please specify",
                    "None of the above",
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["7.6"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`7.questions[7.6]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["7.6"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="7"
                  questionId="7.6"
                />
              )}

            {QuestionData?.["7.6"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["7.6"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["7.6"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 7.7 e-Governance */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="7.7"
          key={"7.7"}
          ref={Ref}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">{"7.7 e-Governance"}</Typography>
                  <HelpTooltip
                    title={
                      "Screen shots of user interfaces, related invoices, wherever applicable and institutional budget statements allocated for the heads of egovernance implementation may be asked during verification"
                    }
                  />
                </Box>
                <Typography variant="body1" gutterBottom>
                  {
                    "7.7.1 The Institution has implemented the policy on Digital India and its egovernance activities are reflected through"
                  }
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.7"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form7Field10"
                  value={form7Field10.value}
                  otherDetailsName="form7Field10OtherDetails"
                  options={[
                    "NAD implementation",
                    "ABC implementation",
                    "Administration including complaint management and paperless office",
                    "Finance and Accounts through digital systems",
                    "Student Admission and Support through e-governance platforms",
                    "Digital services in augmenting examination section",
                    "Use of Samarth e-governance/Institutional MIS/ERP or similar platform",
                    "Secured IT System",
                    "Any other, please specify",
                    "None of the above",
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["7.7"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`7.questions[7.7]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["7.7"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="7"
                  questionId="7.7"
                />
              )}

            {QuestionData?.["7.7"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["7.7"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["7.7"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 7.8 National and International Collaborations */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="7.8"
          key={"7.8"}
          ref={Ref}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    {"7.8 National and International Collaborations"}
                  </Typography>
                  {/* <HelpTooltip title="[Tooltip for Field8]" /> */}
                </Box>
                <Typography variant="body1" gutterBottom>
                  {
                    "7.8.1 The University promotes national and/or international Collaborations through"
                  }
                </Typography>
              </Grid>
              <Grid>
                <CollaborationTable
                  name="form7Field11"
                  options={collaborationOptions}
                  ITEMS={[
                    { id: "a", label: "Student exchange" },
                    { id: "b", label: "Faculty exchange" },
                    { id: "c", label: "Networking and sharing of Resources" },
                    { id: "d", label: "Mentorship programmes" },
                    { id: "e", label: "Research Collaboration" },
                    { id: "f", label: "Industry/Community collaboration" },
                    {
                      id: "i",
                      label:
                        "Community & Services collaboration programs with NGO ",
                    },
                    {
                      id: "j",
                      label: "Collaborative programs for community service",
                    },
                    { id: "k", label: "None of the above" },
                  ]}
                  disabled={
                    disabled ||
                    QuestionData?.["7.8"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                />
              </Grid>
            </Grid>
            {QuestionData?.["7.8"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`7.questions[7.8]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["7.8"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="7"
                  questionId="7.8"
                />
              )}

            {QuestionData?.["7.8"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["7.8"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["7.8"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default GovernanceAndAdministrationCEATC;
