import React, { useEffect } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import { useDispatch } from "react-redux";
import { useField, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";

// import HelpTooltip from "@/components/InputFields/HelpTool";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";

import { getGovernanceAdministration } from "../ISARHscAPIServices";

import { useAuth } from "@/context/AuthContext";
import FormControl from "@mui/material/FormControl";
import InputTextField from "@/components/InputFields/InputTextField";
  import { getAllDataFormNew } from "@/lib/axiosApiServices";
function GovernanceAndAdministrationHSC({ setCountValue }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [form7Field1, errorForm7Field1] = useField("form7Field1");
  const [form7Field2, errorForm7Field2] = useField("form7Field2");
  const [form7Field3, errorForm7Field3] = useField("form7Field3");
  const [form7Field4, errorForm7Field4] = useField("form7Field4");
  const [form7Field5, errorForm7Field5] = useField("form7Field5");
  const [form7Field6, errorForm7Field6] = useField("form7Field6");
  const [form7Field7, errorForm7Field7] = useField("form7Field7");
  const [form7Field8, errorForm7Field8] = useField("form7Field8");

  const [form7FieldNew2Text, errorform7FieldNew2Text] =
    useField("form7FieldNew2Text");
  const [form7FieldNew2, errorform7FieldNew2] = useField("form7FieldNew2");
  const [form7FieldNew3, errorform7FieldNew3] = useField("form7FieldNew3");

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchGovernanceAndAdministration();
    }
  }, [InstId]);

  const fetchGovernanceAndAdministration = () => {
    getAllDataFormNew(InstId, 7)
      .then((res) => {
        if (res) {
          setCountValue(7);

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
            "form7Field3",
            res?.qualityAssuranceSystem?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form7Field4",
            res?.employeeWelfare?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form7Field4OtherDetails",
            res?.employeeWelfare?.otherWelfareDetails
          );

          setFieldValue(
            "form7Field5",
            res?.effortsForEmployability?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form7Field5OtherDetails",
            res?.effortsForEmployability?.otherEmployabilityDetails
          );

          setFieldValue(
            "form7Field6",
            res?.grievanceHandling?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form7Field6OtherDetails",
            res?.grievanceHandling?.otherCellDetails
          );

          setFieldValue(
            "form7Field7",
            res?.egovernance?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form7Field7OtherDetails",
            res?.egovernance?.otherEgovDetails
          );

          setFieldValue(
            "form7FieldNew2Text",
            res?.hospitalQualityAssurance?.accreditations?.accreditationCount
          );
          setFieldValue(
            "form7FieldNew2",
            res?.hospitalQualityAssurance?.infectionControlPractices?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );
          setFieldValue(
            "form7FieldNew3",
            res?.hospitalQualityAssurance?.hqacMonitoringActivities?.supportingDocuments.map(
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
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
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
                <MultiSelectCheckboxField
                  name="form7Field1"
                  value={form7Field1.value}
                  options={[
                    "The IDP/ strategic plan along with long- term goals, Operational Goals, clearly defined milestones are widely published and hosted on the institutional website",
                    "Displaying vision and mission and quality policy in various strategic locations, on the website, brochures, and advertisements",
                  ]}
                />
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
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">7.2 Effective Leadership</Typography>
                  {/* <HelpTooltip title="Inputs on curriculum design received from stakeholders" /> */}
                </Box>
                <Typography variant="body1" gutterBottom>
                  7.2.1 Effective leadership is reflected in various
                  Institutional practices through:
                </Typography>
                <MultiSelectCheckboxField
                  name="form7Field2"
                  value={form7Field2.value}
                  options={[
                    "Adequate representation of stakeholders in decision-making",
                    "Delegation of administrative powers",
                    "Delegation of financial powers",
                    "Effective feedback system",
                    "Inclusion and diversity in leadership (e.g. gender/cadre)",
                  ]}
                />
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
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    7.3 Quality Assurance System
                  </Typography>
                  {/* <HelpTooltip title="Academic Administrative Audit (AAA) to be conducted only by external experts" /> */}
                </Box>
                <Typography variant="body1" gutterBottom>
                  The institution has a dynamic Internal Quality Assurance Cell
                  /System and its facets are:
                </Typography>
                <MultiSelectCheckboxField
                  name="form7Field3"
                  value={form7Field3.value}
                  options={[
                    "IQAS/IQAFC/CIQA is aligned with IDP/Strategic Plan and involves all relevant stakeholders",
                    "IQAFC/IQAS/CIQA intertwines its activities with various committees of the institution",
                    "IQAFC/IQAS/CIQA promotes quality through activities such as orientation programmes on institutional quality, seminars, workshops, etc",
                    "Conducts Academic and Administrative Audits by external experts to assess the institution’s performance and provide feedback to the system",
                    "Practice of Quality Circles",
                  ]}
                />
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
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    7.4 Hospital Quality Assurance
                  </Typography>
                  {/* <HelpTooltip title="[Tooltip for Field8]" /> */}
                </Box>

                <Typography sx={{ mb: 1 }}>
                  7.4.1 Accreditations certifications received by the teaching
                  hospital attached to the institute from various bodies, such
                  as NABH, NABL, ISO and other national and international
                  agencies of repute
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form7FieldNew2Text.name}
                    value={form7FieldNew2Text.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>

                <Typography variant="body1" gutterBottom>
                  7.4.2 Infection prevention and control practices are
                  implemented in the hospital and campus premises to ensure the
                  safety and well-being of staff, students, and visitors:
                </Typography>
                <MultiSelectCheckboxField
                  name="form7FieldNew2"
                  value={form7FieldNew2.value}
                  options={[
                    "Bio-Medical Waste disposal practices",
                    "Periodic sterilization and disinfection of all clinical areas",
                    " Immunization for all care givers and trainees",
                    "Documented antimicrobial usage policy ",
                    "Patient Safety Manuals",
                  ]}
                />

                <Typography variant="body1" gutterBottom>
                  7.4.3 Hospital Quality Assurance Committee (HQAC) periodically
                  conducts and monitors:
                </Typography>
                <MultiSelectCheckboxField
                  name="form7FieldNew3"
                  value={form7FieldNew3.value}
                  options={[
                    " Hospital safety and quality facility audits ",
                    ". Training and awareness in Hospital infection control, Patient safety etc",
                    " Mock Drills",
                    " Hospital quality indicators  ",
                  ]}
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
              <Grid size={{ xs: 12 }}>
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
                <MultiSelectCheckboxField
                  name="form7Field4"
                  value={form7Field4.value}
                  otherDetailsName={"form7Field4OtherDetails"}
                  options={[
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
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    7.6 Efforts for Employability
                  </Typography>
                  {/* <HelpTooltip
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
                  /> */}
                </Box>
                {/* <Typography variant="body1" gutterBottom>
                  The Institution has effective welfare measures for teaching
                  and non-teaching staff which include the following:
                </Typography> */}
                <MultiSelectCheckboxField
                  name="form7Field5"
                  value={form7Field5.value}
                  otherDetailsName="form7Field5OtherDetails"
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
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">7.7 Grievance Handling</Typography>
                  {/* <HelpTooltip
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
                  /> */}
                </Box>
                <Typography variant="body1" gutterBottom>
                  The Institution has the following redressal cells to resolve
                  grievances
                </Typography>
                <MultiSelectCheckboxField
                  name="form7Field6"
                  value={form7Field6.value}
                  otherDetailsName="form7Field6OtherDetails"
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
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">7.8 e-Governance</Typography>
                  {/* <HelpTooltip title="Screen shots of user interfaces, related invoices, wherever applicable and institutional budget statements allocated for the heads of egovernance implementation may be" /> */}
                </Box>
                <Typography variant="body1" gutterBottom>
                  The Institution has implemented the policy on Digital India
                  and its egovernance activities are reflected through:
                </Typography>
                <MultiSelectCheckboxField
                  name="form7Field7"
                  value={form7Field7.value}
                  otherDetailsName="form7Field7OtherDetails"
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
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}

export default GovernanceAndAdministrationHSC;
