import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import HelpTooltip from "@/components/InputFields/HelpTool";
import InputTextField from "@/components/InputFields/InputTextField";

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
import { useField, useFormikContext } from "formik";
import React, { useEffect } from "react";
import CollaborationTable from "@/components/InputFields/CollaborationFieldTable";
import { getGovernanceAdministration } from "../../ISARUniversity/ISARUniversityAPIServices";
import { useAuth } from "@/context/AuthContext";

function GovernanceAdministrationForm() {
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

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
  ];
  const { values, setFieldValue } = useFormikContext();

  const fetchData = async () => {
    try {
      const res = await getGovernanceAdministration(InstId);

      setFieldValue(
        "form7Field1",
        res?.institutionalDevelopmentPlan?.supportingDocuments.map((item) => ({
          optionId: item?.optionId,
          documents: item,
        }))
      );
      setFieldValue(
        "form7Field2",
        res?.effectiveLeadership?.supportingDocuments.map((item) => ({
          optionId: item?.optionId,
          documents: item,
        }))
      );

      setFieldValue(
        "form7Field3",
        res?.effectiveLeadership?.autonomousCollegesData?.autonomousCount
      );
      setFieldValue(
        "form7Field4",
        res?.effectiveLeadership?.autonomousCollegesData?.totalAffiliatedCount
      );
      setFieldValue(
        "form7Field3",
        res?.effectiveLeadership?.autonomousCollegesData?.autonomousCount
      );
      setFieldValue(
        "form7Field5",
        res?.qualityAssuranceSystem?.supportingDocuments.map((item) => ({
          optionId: item?.optionId,
          documents: item,
        }))
      );

      setFieldValue(
        "form7Field6",
        res?.statutoryCompliance?.supportingDocuments.map((item) => ({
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
        "form7Field7OtherDetails",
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

      setFieldValue("form7Field11", res?.collaborations?.collaborationItems);

      setFieldValue("form7Field12", res?.facultyRetention?.retentionPercentage);
    } catch (error) {}
  };

  useEffect(() => {
    fetchData();
  }, []);
  const [form7Field1, meta1] = useField("form7Field1");
  const [form7Field2, meta2] = useField("form7Field2");
  const [form7Field3, meta3] = useField("form7Field3");
  const [form7Field4, meta4] = useField("form7Field4");
  const [form7Field5, meta5] = useField("form7Field5");
  const [form7Field6, meta6] = useField("form7Field6");
  const [form7Field7, meta7] = useField("form7Field7");
  const [form7Field8, meta8] = useField("form7Field8");
  const [form7Field9, meta9] = useField("form7Field9");
  const [form7Field10, meta10] = useField("form7Field10");
  const [form7Field11, meta11] = useField("form7Field11");
  const [form7Field11Doc, meta11Doc] = useField("form7Field11Doc");
  const [form7Field12, meta12] = useField("form7Field12");

  return (
    <Grid container direction="column" spacing={3}>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid item>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    7.1 Institutional Development Plan
                  </Typography>
                  {/* <HelpTooltip title="Inputs on curriculum design received from stakeholders" /> */}
                </Box>
                <Typography variant="body1" gutterBottom>
                  7.1 The Institution has clearly stated its vision and mission
                  which are aligned with the Institutional Development Plan
                  (IDP) / strategic plan through:
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta1.touched && meta1.error)}
                >
                  <MultiSelectCheckboxField
                    name={form7Field1.name}
                    value={form7Field1.value}
                    options={[
                      "Stakeholder’s involvement in the formulation of IDP/strategic plan",
                      "Displaying vision and mission and quality policy in various strategic locations, on the website, brochures, and advertisements",
                      "The IDP/ strategic plan along with long- term goals, Operational Goals, clearly defined milestones are widely published and hosted on the institutional website",
                      "Regular Academics and Administrative Audits which re-orient the institutional activities towards the IDP/strategic plan",
                    ]}
                  />
                  {meta1.touched && meta1.error && (
                    <FormHelperText>{meta1.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 7.2 Effective Leadership */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid item>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">7.2 Effective Leadership</Typography>
                  {/* <HelpTooltip title="Inputs on curriculum design received from stakeholders" /> */}
                </Box>
                <Typography variant="body1" gutterBottom>
                  7.2.1 Effective leadership is reflected in various
                  Institutional practices through:
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta2.touched && meta2.error)}
                >
                  <MultiSelectCheckboxField
                    name={form7Field2.name}
                    value={form7Field2.value}
                    options={[
                      "Adequate representation of stakeholders in decision-making",
                      "Delegation of administrative powers",
                      "Delegation of financial powers",
                      "Effective feedback system",
                      "Inclusion and diversity in leadership (e.g. gender/cadre)",
                    ]}
                  />
                  {meta2.touched && meta2.error && (
                    <FormHelperText>{meta2.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 7.2.2 Percentage of Autonomous colleges */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid item>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    7.2.2 Percentage of Autonomous colleges out of the total
                    number of Colleges
                  </Typography>
                  {/* <HelpTooltip title="Inputs on curriculum design received from stakeholders" /> */}
                </Box>
                <Typography variant="body1" gutterBottom>
                  a. Total number of autonomous colleges affiliated to the
                  University
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta3.touched && meta3.error)}
                >
                  <InputTextField
                    name={form7Field3.name}
                    value={form7Field3.value}
                  />
                  {meta3.touched && meta3.error && (
                    <FormHelperText>{meta3.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item>
                {/* <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    7.2.2 Percentage of Autonomous colleges out of the total
                    number of Colleges (Not applicable for Unitary Universities)
                  </Typography>
                  <HelpTooltip title="Inputs on curriculum design received from stakeholders" />
                </Box> */}
                <Typography variant="body1" gutterBottom>
                  b. Total number of colleges affiliated to the University
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta4.touched && meta4.error)}
                >
                  <InputTextField
                    name={form7Field4.name}
                    value={form7Field4.value}
                  />
                  {meta4.touched && meta4.error && (
                    <FormHelperText>{meta4.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 7.3 Field5 */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid item>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    7.3 Quality Assurance System
                  </Typography>
                  <HelpTooltip title="Academic Administrative Audit (AAA) to be conducted only by external experts" />
                </Box>
                <Typography variant="body1" gutterBottom>
                  The institution has a dynamic Internal Quality Assurance Cell
                  /System and its facets are:
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta5.touched && meta5.error)}
                >
                  <MultiSelectCheckboxField
                    name={form7Field5.name}
                    value={form7Field5.value}
                    options={[
                      "IQAS/IQAC/CIQA is aligned with IDP/Strategic Plan and involves all relevant stakeholders",
                      "IQAC/IQAS/CIQA intertwines its activities with various committees of the institution",
                      "IQAC/IQAS/CIQA promotes quality through activities such as orientation programmes on institutional quality, seminars, workshops, etc",
                      "Conducts Academic and Administrative Audits by external experts to assess the institution’s performance and provide feedback to the system",
                      "Practice of Quality Circles",
                    ]}
                  />
                  {meta5.touched && meta5.error && (
                    <FormHelperText>{meta5.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 7.4 Field7 */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid item>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    7.4 Act, Statutory Compliance and Public Disclosure
                  </Typography>
                  {/* <HelpTooltip title="[Tooltip for Field7]" /> */}
                </Box>
                <Typography variant="body1" gutterBottom>
                  The Act, Statutes, Ordinances, Regulations of the university
                  are framed in accordance with the statutory guidelines and
                  made available on the institutional website.
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta7.touched && meta7.error)}
                >
                  <MultiSelectCheckboxField
                    name={form7Field6.name}
                    value={form7Field6.value}
                    options={[
                      "Statutes, Regulations and Ordinances are framed as per the Acts and statutory guidelines",
                      "Details of the members of different statutory committees and their functions",
                      "Frequency of meetings and Minutes of meetings",
                      "Annual reports",
                      "Curriculum, Academic regulation, calendar circulars, etc.",
                    ]}
                  />
                  {meta7.touched && meta7.error && (
                    <FormHelperText>{meta7.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 7.5 Field8 */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid item>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    7.5 Student and Employee Welfare
                  </Typography>
                  {/* <HelpTooltip title="[Tooltip for Field8]" /> */}
                </Box>
                <Typography variant="body1" gutterBottom>
                  The Institution has effective welfare measures for teaching
                  and nonteaching staff which include the following:
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta8.touched && meta8.error)}
                >
                  <MultiSelectCheckboxField
                    name={form7Field7.name}
                    value={form7Field7.value}
                    otherDetailsName={"form7Field7OtherDetails"}
                    options={[
                      "Subsidized interest/interest free loans for student and employee welfare",
                      "Subsidized interest/interest free loans for student and employee welfare",
                      "Health and life insurance schemes",
                      "Support through in-campus infrastructure facilities like in-house crèche, school(s), staff quarters, hospital, and other facilities",
                      "Policy on various types of leave (such as sabbatical and study leave) and academic concessions",
                      "CAS and other promotion avenues for faculty and staff",
                      "Safety audit and resultant maintenance for continuous quality living and ambience",
                      "Scholarships for needy students, freeships/ fee waivers, medical insurance benefits",
                      "Any other, please specify",
                    ]}
                  />
                  {meta8.touched && meta8.error && (
                    <FormHelperText>{meta8.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid item>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    7.6 Efforts for Employability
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
                {/* <Typography variant="body1" gutterBottom>
                  The Institution has effective welfare measures for teaching
                  and non-teaching staff which include the following:
                </Typography> */}
                <FormControl
                  component="fieldset"
                  error={Boolean(meta9.touched && meta9.error)}
                >
                  <MultiSelectCheckboxField
                    name={form7Field8.name}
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
                    ]}
                  />
                  {meta9.touched && meta9.error && (
                    <FormHelperText>{meta9.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid item>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">7.7 Grievance Handling</Typography>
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
                  The Institution has the following redressal cells to resolve
                  grievances
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta9.touched && meta9.error)}
                >
                  <MultiSelectCheckboxField
                    name={form7Field9.name}
                    value={form7Field9.value}
                    otherDetailsName="form7Field9OtherDetails"
                    options={[
                      "Complaints committee",
                      "Anti-Ragging Cell",
                      "Grievance redressal Cell",
                      "Ombudsperson",
                      "Access to e-Samadhan portal",
                      "Equal Opportunity like SC/ST,OBC/Minority cells, etc",
                      "Any other, please specify",
                    ]}
                  />
                  {meta9.touched && meta9.error && (
                    <FormHelperText>{meta9.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid item>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">7.8 e-Governance</Typography>
                  <HelpTooltip title="Screen shots of user interfaces, related invoices, wherever applicable and institutional budget statements allocated for the heads of egovernance implementation may be" />
                </Box>
                <Typography variant="body1" gutterBottom>
                  The Institution has implemented the policy on Digital India
                  and its egovernance activities are reflected through:
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta9.touched && meta9.error)}
                >
                  <MultiSelectCheckboxField
                    name={form7Field10.name}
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
                    ]}
                  />
                  {meta9.touched && meta9.error && (
                    <FormHelperText>{meta9.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid item>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    7.9 National and International Collaborations
                  </Typography>
                  {/* <HelpTooltip title="[Tooltip for Field8]" /> */}
                </Box>
                <Typography variant="body1" gutterBottom>
                  The University promotes national and/or international
                  Collaborations through
                </Typography>
              </Grid>
              <Grid>
                <CollaborationTable
                  name="form7Field11"
                  options={collaborationOptions}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid item>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">7.10 Faculty Retention</Typography>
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
                <Typography variant="body1" gutterBottom>
                  Percentage of full-time teachers retained during the last
                  three years
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta3.touched && meta3.error)}
                >
                  <InputTextField
                    name={form7Field12.name}
                    value={form7Field12.value}
                  />
                  {meta3.touched && meta3.error && (
                    <FormHelperText>{meta3.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}

export default GovernanceAdministrationForm;
