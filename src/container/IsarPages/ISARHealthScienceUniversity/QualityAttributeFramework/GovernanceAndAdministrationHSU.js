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

import CollaborationTable from "@/components/InputFields/CollaborationFieldTable";
import GlobalTemplateDownload from "@/components/GlobalTemplateDownload/GlobalTemplateDownload";
import HelpTooltip from "@/components/InputFields/HelpTool";
import InputTextField from "@/components/InputFields/InputTextField";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import { getGovernanceAdministration } from "../ISARHealthSeienceUniversityAPIServices";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import { useAuth } from "@/context/AuthContext";

const GovernanceAndAdministrationHSU = ({
  setCountValue,
  onFormLoadComplete,
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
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

  const [form7Field1, errorForm7Field1] = useField("form7Field1");
  const [form7Field2, errorForm7Field2] = useField("form7Field2");
  const [form7Field3, errorForm7Field3] = useField("form7Field3");
  const [form7Field4, errorForm7Field4] = useField("form7Field4");
  const [form7Field41, errorForm7Field41] = useField("form7Field41");
  const [form7Field42, errorForm7Field42] = useField("form7Field42");
  const [form7Field43, errorForm7Field43] = useField("form7Field43");
  const [form7Field5, errorForm7Field5] = useField("form7Field5");
  const [form7Field6, errorForm7Field6] = useField("form7Field6");
  const [form7Field7, errorForm7Field7] = useField("form7Field7");
  const [form7Field8, errorForm7Field8] = useField("form7Field8");
  const [form7Field9, errorForm7Field9] = useField("form7Field9");
  const [form7Field10, errorForm7Field10] = useField("form7Field10");
  const [form7Field11, errorForm7Field11] = useField("form7Field11");

  // const [form7Field11Doc, errorForm7Field11Doc] = useField("form7Field11Doc");
  const [form7Field12, errorForm7Field12] = useField("form7Field12");

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchGovernanceAndAdministration();
    }
  }, [InstId]);

  const fetchGovernanceAndAdministration = () => {
    getGovernanceAdministration(InstId)
      .then((res) => {
        if (res) {
          setCountValue(11);

          onFormLoadComplete();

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
          // setFieldValue(
          //   "form7Field3",
          //   res?.effectiveLeadership?.autonomousCollegesData?.autonomousCount
          // );
          // setFieldValue(
          //   "form7Field4",
          //   res?.effectiveLeadership?.autonomousCollegesData
          //     ?.totalAffiliatedCount
          // );
          // setFieldValue(
          //   "form7Field3",
          //   res?.effectiveLeadership?.autonomousCollegesData?.autonomousCount
          // );
          setFieldValue(
            "form7Field5",
            res?.qualityAssuranceSystem?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form7Field41",
            res?.hospitalQualityAssurance?.AccreditationsCertifications?.value
          );

          setFieldValue(
            "form7Field42",
            res?.hospitalQualityAssurance?.infectionPrevention?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          setFieldValue(
            "form7Field43",
            res?.hospitalQualityAssurance?.hqac?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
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
          setFieldValue(
            "form7Field11",
            res?.collaborations?.collaborationItems
          );
          setFieldValue(
            "form7Field12",
            res?.facultyRetention?.retentionPercentage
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
                    {t("7.1 Institutional Development Plan")}
                  </Typography>
                </Box>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "7.1 The Institution has clearly stated its vision and mission which are aligned with the Institutional Development Plan (IDP) / strategic plan through"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  name="form7Field1"
                  value={form7Field1.value}
                  options={[
                    t(
                      "Stakeholder’s involvement in the formulation of IDP/strategic plan"
                    ),
                    t(
                      "Displaying vision and mission and quality policy in various strategic locations, on the website, brochures, and advertisements"
                    ),
                    t(
                      "The IDP/ strategic plan along with long- term goals, Operational Goals, clearly defined milestones are widely published and hosted on the institutional website"
                    ),
                    t(
                      "Regular Academics and Administrative Audits which re-orient the institutional activities towards the IDP/strategic plan"
                    ),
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
                  <Typography variant="h6">
                    {t("7.2 Effective Leadership")}
                  </Typography>
                </Box>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "Effective leadership is reflected in various Institutional practices through"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  name="form7Field2"
                  value={form7Field2.value}
                  options={[
                    t(
                      "Adequate representation of stakeholders in decision-making"
                    ),
                    t("Delegation of administrative powers"),
                    t("Delegation of financial powers"),
                    t("Effective feedback system"),
                    t(
                      "Inclusion and diversity in leadership (e.g. gender/cadre)"
                    ),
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
                    {t("7.3 Quality Assurance System")}
                  </Typography>
                  {/* <HelpTooltip title="Academic Administrative Audit (AAA) to be conducted only by external experts" /> */}
                </Box>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "The institution has a dynamic Internal Quality Assurance Cell /System and its facets are"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  name="form7Field5"
                  value={form7Field5.value}
                  options={[
                    t(
                      "IQAS/IQAC/CIQA is aligned with IDP/Strategic Plan and involves all relevant stakeholders"
                    ),
                    t(
                      "IQAC/IQAS/CIQA intertwines its activities with various committees of the institution"
                    ),
                    t(
                      "IQAC/IQAS/CIQA promotes quality through activities such as orientation programmes on institutional quality, seminars, workshops, etc"
                    ),
                    t(
                      "Conducts Academic and Administrative Audits by external experts to assess the institution’s performance and provide feedback to the system"
                    ),
                    t("Practice of Quality Circles"),
                    t(
                      "Participates in National and International Accreditations, Rankings and Quality certifications"
                    ),
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 7.4 Hospital Quality Assurance */}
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
                    {t("7.4 Hospital Quality Assurance")}
                  </Typography>
                  {/* <HelpTooltip title="Administrative Audit (AA) to be conducted by external experts only" /> */}
                </Box>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12 }}>
                    <Typography variant="body1" gutterBottom>
                      {t(
                        "7.4.1 Accreditations certifications received by the teaching hospital attached to the institute from various bodies , such as NABH, NABL, ISO and other national and international agencies of repute"
                      )}
                    </Typography>
                    <FormControl component="fieldset">
                      <RadioGroup
                        row
                        name="form6Field12"
                        value={form7Field41.value || ""}
                        onChange={(e) =>
                          setFieldValue("form7Field41", e.target.value)
                        }
                      >
                        <FormControlLabel
                          value="Yes"
                          control={<Radio />}
                          label={t("Yes")}
                        />
                        <FormControlLabel
                          value="No"
                          control={<Radio />}
                          label={t("No")}
                        />
                      </RadioGroup>
                    </FormControl>
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Typography variant="body1" gutterBottom>
                      {t(
                        "7.4.2 Infection prevention and control practices are implemented in the hospital and campus premises to ensure the safety and well-being of staff, students, and visitors"
                      )}
                    </Typography>
                    <MultiSelectCheckboxField
                      name="form7Field42"
                      value={form7Field42.value}
                      options={[
                        t("Bio-Medical Waste disposal practices"),
                        t(
                          "Periodic sterilisation and disinfection of all clinical areas"
                        ),
                        t("Immunization for all care givers and trainees"),
                        t("Documented antimicrobial usage policy"),
                        t("Patient Safety Manuals"),
                      ]}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Typography variant="body1" gutterBottom>
                      {t(
                        "7.4.3 Hospital Quality Assurance Committee (HQAC) periodically conducts and monitors"
                      )}
                    </Typography>
                    <MultiSelectCheckboxField
                      name="form7Field43"
                      value={form7Field43.value}
                      options={[
                        t("Hospital safety and quality facility audits"),
                        t(
                          "Training and awareness in Hospital infection control, Patient safety etc"
                        ),
                        t("Mock Drills"),
                        t("Hospital quality indicators"),
                      ]}
                    />
                  </Grid>
                </Grid>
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
                    {t("7.5 Act, Statutory Compliance and Public Disclosure")}
                  </Typography>
                </Box>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "The Act, Statutes, Ordinances, Regulations of the university are framed in accordance with the statutory guidelines and made available on the institutional website."
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  name="form7Field6"
                  value={form7Field6.value}
                  options={[
                    t(
                      "Statutes, Regulations and Ordinances are framed as per the Acts and statutory guidelines"
                    ),
                    t(
                      "Details of the members of different statutory committees and their functions"
                    ),
                    t("Frequency of meetings and Minutes of meetings"),
                    t("Annual reports"),
                    t(
                      "Curriculum, Academic regulation, calendar circulars, etc"
                    ),
                  ]}
                />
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
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    {t("7.6 Student and Employee Welfare")}
                  </Typography>
                </Box>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "The Institution has effective welfare measures for teaching and non-teaching staff which include the following"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  name="form7Field7"
                  value={form7Field7.value}
                  otherDetailsName={"form7Field7OtherDetails"}
                  options={[
                    t(
                      "Subsidized interest/interest free loans for student and employee welfare"
                    ),
                    t(
                      "Provisions/Reservations for employees' dependents in admission"
                    ),
                    t("Health and life insurance schemes"),
                    t(
                      "Support through in-campus infrastructure facilities like in-house crèche, school(s), staff quarters, hospital, and other facilities"
                    ),
                    t(
                      "Policy on various types of leave (such as sabbatical and study leave) and academic concessions"
                    ),
                    t("CAS and other promotion avenues for faculty and staff"),
                    t(
                      "Safety audit and resultant maintenance for continuous quality living and ambience"
                    ),
                    t(
                      "Scholarships for needy students, freeships/ fee waivers, medical insurance benefits"
                    ),
                    t("Any other, please specify"),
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
                    {t("7.7 Efforts for Employability")}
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
                <MultiSelectCheckboxField
                  name="form7Field8"
                  value={form7Field8.value}
                  otherDetailsName="form7Field8OtherDetails"
                  options={[
                    t("Aptitude development"),
                    t("Communication development"),
                    t("Personality development"),
                    t("Life Skills workshops"),
                    t(
                      "Organizing pooled campus interviews / Job Fair/Placement Drives"
                    ),
                    t("Mentoring/Career counseling for Employability"),
                    t("Job-Ready Courses"),
                    "Any other employability-related initiatives",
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
                    {t("7.8 Grievance Handling")}
                  </Typography>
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
                  {t(
                    "The Institution has the following redressal cells to resolve grievances"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  name="form7Field9"
                  value={form7Field9.value}
                  otherDetailsName="form7Field9OtherDetails"
                  options={[
                    t("Complaints committee"),
                    t("Anti-Ragging Cell"),
                    t("Grievance redressal Cell"),
                    t("Ombudsperson"),
                    t("Access to e-Samadhan portal"),
                    t("Equal Opportunity like SC/ST,OBC/Minority cells, etc"),
                    "Specify if, there is any other Cell",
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
                  <Typography variant="h6">{t("7.9 e-Governance")}</Typography>
                  {/* <HelpTooltip title="Screen shots of user interfaces, related invoices, wherever applicable and institutional budget statements allocated for the heads of e-governance implementation may be asked during verification" /> */}
                </Box>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "The Institution has implemented the policy on Digital India and its e-governance activities are reflected through:"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  name="form7Field10"
                  value={form7Field10.value}
                  otherDetailsName="form7Field10OtherDetails"
                  options={[
                    t("NAD implementation"),
                    t("ABC implementation"),
                    t(
                      "Administration including complaint management and paperless office"
                    ),
                    t("Finance and Accounts through digital systems"),
                    t(
                      "Student Admission and Support through e-governance platforms"
                    ),
                    t("Digital services in augmenting examination section"),
                    t(
                      "Use of Samarth e-governance/Institutional MIS/ERP or similar platform"
                    ),
                    t("Secured IT System"),
                    t(
                      "Patients, visiting the teaching hospitals are registered with Unique Ayushman Bharat Health Account ID "
                    ),
                    t("Hospital Information Management System (HIMS)"),
                    t("Any other, please specify"),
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
                    {t("7.10 National and International Collaborations")}
                  </Typography>
                </Box>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "The University promotes national and/or international Collaborations through"
                  )}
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
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Typography variant="h6">
                      {t("7.11 Faculty Retention")}
                    </Typography>
                  </Box>
                  {/* <Box mb={2}>
                    <GlobalTemplateDownload
                      questionId={"7.10"}
                      attributeType={"university"}
                    />
                  </Box> */}
                </Box>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "Percentage of full-time teachers retained during the last three years"
                  )}
                </Typography>
                {/* <FormControl component="fieldset">
                  <InputTextField
                    name={form7Field12.name}
                    value={form7Field12.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl> */}
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default GovernanceAndAdministrationHSU;
