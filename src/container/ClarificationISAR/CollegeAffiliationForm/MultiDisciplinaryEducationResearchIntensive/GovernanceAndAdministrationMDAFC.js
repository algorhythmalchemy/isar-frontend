import React, { useEffect } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import { useDispatch } from "react-redux";
import { useField, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";

import HelpTooltip from "@/components/InputFields/HelpTool";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";

import { getGovernanceAdministration } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

function GovernanceAndAdministrationMDAFC({
  setCountValue,
  disabled,
  QuestionData,
  SubmitForm,
  Ref,
  FieldId,
}) {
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

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchGovernanceAndAdministration();
    }
  }, [InstId, FieldId]);

  const fetchGovernanceAndAdministration = () => {
    getGovernanceAdministration(InstId, API_VARIANT_TYPE?.MLT_COLLEGE)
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
          id="7.1"
          key={"7.1"}
          ref={Ref}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    {t("7.1 Institutional Development Plan")}
                  </Typography>
                  {/* <HelpTooltip title="Inputs on curriculum design received from stakeholders" /> */}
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
                  name="form7Field1"
                  value={form7Field1.value}
                  options={[
                    // t(
                    //   "Stakeholder’s involvement in the formulation of IDP/strategic plan"
                    // ),

                    t(
                      "The IDP/ strategic plan along with long- term goals, Operational Goals, clearly defined milestones are widely published and hosted on the institutional website"
                    ),
                    t(
                      "Displaying vision and mission and quality policy in various strategic locations, on the website, brochures, and advertisements"
                    ),
                    t(
                      "Special focus given in IDP for Multi-disciplinary programs and Research"
                    ),
                    // t(
                    //   "Regular Academics and Administrative Audits which re-orient the institutional activities towards the IDP/strategic plan"
                    // ),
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
                  {/* <HelpTooltip title="Inputs on curriculum design received from stakeholders" /> */}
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
                  <HelpTooltip
                    title={t(
                      "Academic Administrative Audit (AAA) to be conducted only by external experts"
                    )}
                  />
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
                  name="form7Field3"
                  value={form7Field3.value}
                  options={[
                    t("IQAS/IQAC involves all relevant stakeholders."),

                    t(
                      " IQAC/IQAS intertwines its activities through various committees of the institution "
                    ),
                    t(
                      "IQAC/IQAS promotes quality through activities such as orientation programmes on institutional quality, seminars, workshops, etc."
                    ),
                    // t(
                    //   "Conducts Academic and Administrative Audits by external experts to assess the institution’s performance and provide feedback to the system"
                    // ),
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
                    {t("7.4 Student and Employee Welfare")}
                  </Typography>
                  {/* <HelpTooltip title="[Tooltip for Field8]" /> */}
                </Box>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "7.4.1 The Institution has effective welfare measures for teaching and non-teaching staff and other beneficiaries which include the following "
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.4"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form7Field4"
                  value={form7Field4.value}
                  otherDetailsName={"form7Field4OtherDetails"}
                  options={[
                    t(
                      "Subsidized interest/interest free loans for student and employee welfare "
                    ),
                    t(
                      " Provisions/Reservations for employees' dependents in admission"
                    ),
                    t("Health and life insurance schemes"),
                    t(
                      "Scholarships for needy students, freeships/ fee waivers"
                    ),
                    // t(
                    //   "Support through in-campus infrastructure facilities like in-house crèche, school(s), staff quarters, hospital, and other facilities"
                    // ),
                    // t(
                    //   "Policy on various types of leave (such as sabbatical and study leave) and academic concessions"
                    // ),
                    t("CAS and other promotion avenues for faculty and staff"),
                    // t(
                    //   "Safety audit and resultant maintenance for continuous quality living and ambience"
                    // ),

                    t("Any other, please specify"),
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
                    {t("7.5 Efforts for Employability")}
                  </Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          t(
                            "Attendance and sample certificates of selected activities for the claims made may be sought during verification"
                          ),
                          t(
                            "Avoid programmes conducted as part of the curriculum"
                          ),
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
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.5"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form7Field5"
                  value={form7Field5.value}
                  otherDetailsName="form7Field5OtherDetails"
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
                    {t("7.6 Grievance Handling")}
                  </Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          t(
                            "Reports of the management of grievances from the concerned committee/Cell may be sought"
                          ),
                          t(
                            "The mechanism of redressal document to be uploaded and should be available as a document and preferably hosted on the HEI’s website"
                          ),
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "7.6.1 The Institution has the following redressal cells to resolve grievances"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.6"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form7Field6"
                  value={form7Field6.value}
                  otherDetailsName="form7Field6OtherDetails"
                  options={[
                    t("Complaints committee"),
                    t("Anti-Ragging Cell"),
                    t("Grievance redressal Cell"),
                    // t("Ombudsperson"),
                    t("Access to e-Samadhan portal"),
                    t("Equal Opportunity like SC/ST,OBC/Minority cells, etc"),
                    t("Any other, please specify"),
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
                  <Typography variant="h6">{t("7.7 e-Governance")}</Typography>
                  <HelpTooltip
                    title={t(
                      "Screen shots of user interfaces, related invoices, wherever applicable and institutional budget statements allocated for the heads of egovernance implementation may be asked during verification"
                    )}
                  />
                </Box>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "7.7.1 The Institution has implemented the policy on Digital India and its egovernance activities are reflected through:"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.7"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form7Field7"
                  value={form7Field7.value}
                  otherDetailsName="form7Field7OtherDetails"
                  options={[
                    t("NAD implementation"),
                    t("ABC implementation"),
                    t(
                      "Administration including complaint management and paperless office"
                    ),
                    t("Finance and Accounts through digital systems"),
                    // t(
                    //   "Student Admission and Support through e-governance platforms"
                    // ),
                    // t("Digital services in augmenting examination section"),
                    t(
                      "Use of e-governance/Institutional MIS/ERP or similar platform"
                    ),
                    // t("Secured IT System"),
                    t("Any other, please specify"),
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
    </Grid>
  );
}

export default GovernanceAndAdministrationMDAFC;
