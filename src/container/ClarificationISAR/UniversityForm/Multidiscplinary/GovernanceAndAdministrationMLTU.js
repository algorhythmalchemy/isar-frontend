import React, { useEffect, useState } from "react";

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
import GlobalTemplateDownload from "@/components/GlobalTemplateDownload/GlobalTemplateDownload";
import CollaborationTable from "@/components/InputFields/CollaborationFieldTable";
import HelpTooltip from "@/components/InputFields/HelpTool";
import InputTextField from "@/components/InputFields/InputTextField";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import NaaCLoader from "@/components/NaaCLoader";

import { getGovernanceAdministration } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";

import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const GovernanceAndAdministrationMLTU = ({
  setCountValue,
  disabled,
  QuestionData,
  SubmitForm,
  Ref,
  FieldId,
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const [loading, setLoading] = useState(false);

  const { values, setFieldValue } = useFormikContext();

  const [form7Field1, errorForm7Field1] = useField("form7Field1");
  const [form7Field2, errorForm7Field2] = useField("form7Field2");
  const [form7Field3, errorForm7Field3] = useField("form7Field3");
  const [form7Field4, errorForm7Field4] = useField("form7Field4");
  const [form7Field5, errorForm7Field5] = useField("form7Field5");
  const [form7Field6, errorForm7Field6] = useField("form7Field6");
  const [form7Field7, errorForm7Field7] = useField("form7Field7");
  const [form7Field8, errorForm7Field8] = useField("form7Field8");
  const [form7Field9, errorForm7Field9] = useField("form7Field9");
  const [form7Field10, errorForm7Field10] = useField("form7Field10");
  const [form7Field11, errorForm7Field11] = useField("form7Field11");
  const [form7Field12, errorForm7Field12] = useField("form7Field12");
  const [form7Field13, errorForm7Field13] = useField("form7Field13");

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchGovernanceAndAdministration();
    }
  }, [InstId, FieldId]);

  const fetchGovernanceAndAdministration = async () => {
    setLoading(true);
    try {
      const res = await getGovernanceAdministration(
        InstId,
        API_VARIANT_TYPE?.MLT_UNIVERSITY
      );
      if (res) {
        setCountValue(10);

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
          res?.effectiveLeadership?.autonomousCollegesData?.autonomousCount
        );
        setFieldValue(
          "form7Field4",
          res?.effectiveLeadership?.autonomousCollegesData?.totalAffiliatedCount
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

        // setFieldValue("form7Field12", res?.facultyRetention?.retentionPercentage);
        // setFieldValue(
        //   "form7Field13",
        //   res?.facultyRetention?.teachersWorkedInTheInstitution
        // );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Grid container direction="column" spacing={3}>
      {loading && <NaaCLoader />}
      {/* 7.1 Institutional Development Plan */}
      <Grid size={{ xs: 12 }}>
        <Card
          id="7.1"
          key={"7.1"}
          ref={Ref}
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
                    "7.1.1 The Institution has clearly stated its vision and mission which are aligned with the Institutional Development Plan (IDP) / strategic plan through"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="7.1"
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
                    t(
                      "Special focus given in IDP for Multi-disciplinary programs and Research"
                    ),
                    t("None of the above"),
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
                    {t("7.2 Effective Leadership")}
                  </Typography>
                </Box>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "7.2.1 Effective leadership is reflected in various Institutional practices through"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.2"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="7.2"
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
                    t("None of the above"),
                  ]}
                />
              </Grid>
            </Grid>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    {t(
                      "7.2.2 Percentage of Autonomous colleges out of the total number of Colleges"
                    )}
                  </Typography>
                </Box>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "7.2.2.1 Total number of autonomous colleges affiliated to the University"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["7.2"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form7Field3.name}
                    value={form7Field3.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "7.2.2.2 Total number of colleges affiliated to the University"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["7.2"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form7Field4.name}
                    value={form7Field4.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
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

      {/* 7.3 Field5 */}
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
                    {t("7.3 Quality Assurance System")}
                  </Typography>
                  <HelpTooltip title="Academic Administrative Audit (AAA) to be conducted only by external experts" />
                </Box>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "7.3.1 The institution has a dynamic Internal Quality Assurance Cell /System and its facets are"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.3"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="7.3"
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
                    t("None of the above"),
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
                    QuestionData?.["7.2"]?.review2?.reviewer2Message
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

      {/* 7.4 Field7 */}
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
                    {t("7.4 Act, Statutory Compliance and Public Disclosure")}
                  </Typography>
                </Box>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "7.4.1 The Act, Statutes, Ordinances, Regulations of the university are framed in accordance with the statutory guidelines and made available on the institutional website."
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.4"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="7.4"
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
                    t("None of the above"),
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

      {/* 7.5 Field8 */}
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
                    {t("7.5 Student and Employee Welfare")}
                  </Typography>
                </Box>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "7.5.1 The Institution has effective welfare measures for teaching and non-teaching staff which include the following"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.5"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="7.5"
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
                    t("None of the above"),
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

      <Grid size={{ xs: 12 }}>
        <Card
          id="7.6"
          key={"7.6"}
          ref={Ref}
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    {t("7.6 Efforts for Employability")}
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
                <Typography variant="h6">
                  {t(
                    "7.6.1 The Institution has taken following efforts for employability"
                  )}
                </Typography>
                {/* <Typography variant="body1" gutterBottom>
                  The Institution has effective welfare measures for teaching
                  and non-teaching staff which include the following:
                </Typography> */}
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.6"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="7.6"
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
                    t("Any other employability-related initiatives"),
                    t("None of the above"),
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

      <Grid size={{ xs: 12 }}>
        <Card
          id="7.7"
          key={"7.7"}
          ref={Ref}
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    {t("7.7 Grievance Handling")}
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
                  {t(
                    "7.7.1 The Institution has the following redressal cells to resolve grievances"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.7"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="7.7"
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
                    t("Specify if, there is any other Cell"),
                    t("None of the above"),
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
                  <Typography variant="h6">{t("7.8 e-Governance")}</Typography>
                  <HelpTooltip title="Screen shots of user interfaces, related invoices, wherever applicable and institutional budget statements allocated for the heads of egovernance implementation may be asked during verification" />
                </Box>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "7.8.1 The Institution has implemented the policy on Digital India and its egovernance activities are reflected through"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.8"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="7.8"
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
                    t("Any other, please specify"),
                    t("None of the above"),
                  ]}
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

      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="7.9"
          key={"7.9"}
          ref={Ref}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    {t("7.9 National and International Collaborations")}
                  </Typography>
                </Box>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "7.9.1 The University promotes national and/or international Collaborations through"
                  )}
                </Typography>
              </Grid>
              <Grid>
                <CollaborationTable
                  disabled={
                    disabled ||
                    QuestionData?.["7.9"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="sku"
                  name="form7Field11"
                  ITEMS={[
                    { id: "a", label: "Student exchange" },
                    { id: "b", label: "Faculty exchange" },
                    { id: "c", label: "Networking and sharing of Resources" },
                    { id: "d", label: "Mentorship programmes" },
                    { id: "e", label: "Research Collaboration" },
                    { id: "f", label: "Industry/Community collaboration" },
                    {
                      id: "g",
                      label:
                        "National and international Multi-discipline collaboration",
                    },
                    { id: "h", label: "None of the above" },
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["7.9"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`7.questions[7.9]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["7.9"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="7"
                  questionId="7.9"
                />
              )}

            {QuestionData?.["7.9"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["7.9"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["7.9"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="7.10"
          key={"7.10"}
          ref={Ref}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Typography variant="h6">
                      {t("7.10 Faculty Retention")}
                    </Typography>
                    {/* <HelpTooltip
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
                    /> */}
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
                    "7.10.1 Percentage of full-time teachers retained during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form7Field12.name}
                    value={form7Field12.value}
                  />
                </FormControl>
              </Grid>
              {/* <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "7.10.1.1 Number of full time teachers worked in the institution throughout the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form7Field13.name}
                    value={form7Field13.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid> */}
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default GovernanceAndAdministrationMLTU;
