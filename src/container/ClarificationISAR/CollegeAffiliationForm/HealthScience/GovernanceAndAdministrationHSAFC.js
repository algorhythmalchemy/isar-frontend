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
import FormControl from "@mui/material/FormControl";
import InputTextField from "@/components/InputFields/InputTextField";
import FormHelperText from "@mui/material/FormHelperText";
import SupportingDocument from "@/components/InputFields/SuportingDocument";
import IconButton from "@mui/material/IconButton";

import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

function GovernanceAndAdministrationHSAFC({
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

  const handleAdd = (fieldName, Id) => {
    const currentData = values[fieldName] || [];
    const updatedData = [
      ...currentData,
      { purpose: "", fileId: "", questionId: Id },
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

  const [form7Field1, errorForm7Field1] = useField("form7Field1");
  const [form7Field2, errorForm7Field2] = useField("form7Field2");
  const [form7Field3, errorForm7Field3] = useField("form7Field3");
  const [form7Field4, errorForm7Field4] = useField("form7Field4");
  const [form7Field5, errorForm7Field5] = useField("form7Field5");
  const [form7Field6, errorForm7Field6] = useField("form7Field6");
  const [form7Field7, errorForm7Field7] = useField("form7Field7");
  const [form7Field8, errorForm7Field8] = useField("form7Field8");

  const [form7Field41Doc, errorForm7Field41Doc] = useField("form7Field41Doc");
  const [form7Field41, errorForm7Field41] = useField("form7Field41");
  const [form7Field42, errorForm7Field42] = useField("form7Field42");
  const [form7Field43, errorForm7Field43] = useField("form7Field43");

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchGovernanceAndAdministration();
    }
  }, [InstId, FieldId]);

  const fetchGovernanceAndAdministration = () => {
    getGovernanceAdministration(InstId, API_VARIANT_TYPE?.HS_COLLEGE)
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
            "form7Field41",
            res?.hospitalQualityAssurance?.accreditations?.accreditationCount
          );
          setFieldValue(
            "form7Field41Doc",
            res?.hospitalQualityAssurance?.accreditations?.supportingDocuments
          );
          setFieldValue(
            "form7Field42",
            res?.hospitalQualityAssurance?.infectionControlPractices?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );
          setFieldValue(
            "form7Field43",
            res?.hospitalQualityAssurance?.hqacMonitoringActivities?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );
          setFieldValue(
            "form7Field5OtherDetails",
            res?.employeeWelfare?.otherWelfareDetails
          );

          setFieldValue(
            "form7Field5",
            res?.employeeWelfare?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );
          setFieldValue(
            "form7Field6OtherDetails",
            res?.effortsForEmployability?.otherEmployabilityDetails
          );

          setFieldValue(
            "form7Field6",
            res?.effortsForEmployability?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );
          setFieldValue(
            "form7Field7",
            res?.grievanceHandling?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form7Field7OtherDetails",
            res?.grievanceHandling?.otherEgovDetails
          );
          setFieldValue(
            "form7Field8",
            res?.egovernance?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form7Field8OtherDetails",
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
                    {t("7.4 Hospital Quality Assurance")}
                  </Typography>
                  {/* <HelpTooltip title="[Tooltip for Field8]" /> */}
                </Box>
              </Grid>
              <Grid container direction="column" spacing={2}>
                <Grid size={{ xs: 12 }}>
                  <Typography sx={{ mb: 1 }}>
                    7.4.1 Number of non-credit (Value-added courses outside the
                    curriculum) courses offered during the last three years.
                  </Typography>
                  <FormControl
                    component="fieldset"
                    error={Boolean(
                      errorForm7Field41.touched && errorForm7Field41.error
                    )}
                  >
                    <InputTextField
                      disabled={
                        disabled ||
                        QuestionData?.["7.4"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      name={form7Field41.name}
                      value={form7Field41.value}
                    />
                  </FormControl>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                    <Typography>Supporting Document</Typography>
                    <HelpTooltip
                      title={
                        <ul>
                          {[
                            "List of newly introduced or revised courses (without repeat count) certified by the competent authority",
                            "Extract of the relevant part/para of Approved Minutes of BoS / Academic Council or Senate meetings for courses introduced or revised, certified by the competent authority",
                          ].map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                        </ul>
                      }
                    />
                  </Box>

                  {form7Field41Doc.value.map((item, idx) => (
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
                          QuestionData?.["7.4"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        QuestionId={"7.4"}
                        nameFile={`form7Field41Doc[${idx}].fileId`}
                        namepreviewUrl={`form7Field41Doc[${idx}].previewUrl`}
                        namePurpose={`form7Field41Doc[${idx}].purpose`}
                        value={item.fileId}
                        acceptedFileTypes=".pdf,.xls,.xlsx"
                        maxFileSizeMB={10}
                        title="Choose a file"
                        placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      />

                      {form7Field41Doc.value.length > 1 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["7.4"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() => handleRemove("form7Field41Doc", idx)}
                          sx={{ ml: 1, color: "error.main" }}
                          aria-label="Remove this document"
                        >
                          <DeleteOutlineOutlinedIcon fontSize="small" />
                        </IconButton>
                      )}

                      {idx === form7Field41Doc.value.length - 1 &&
                        form7Field41Doc.value.length < 5 && (
                          <IconButton
                            disabled={
                              disabled ||
                              QuestionData?.["7.4"]?.review2
                                ?.reviewer2Decision != "rejected"
                            }
                            size="small"
                            onClick={() =>
                              handleAdd("form7Field41Doc", "7.4.1")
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
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "7.4.2 Infection prevention and control practices are implemented in the hospital and campus premises to ensure the safety and well-being of staff, students, and visitors"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.4"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form7Field42"
                  value={form7Field42.value}
                  otherDetailsName={"form7Field42OtherDetails"}
                  options={[
                    "Bio-Medical Waste disposal practices",
                    "Periodic sterilization and disinfection of all clinical areas",
                    "Immunization for all care givers and trainees",
                    "Documented antimicrobial usage policy",
                    "Patient Safety Manuals",
                    t("None of the above"),
                  ]}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  7.4.3 Hospital Quality Assurance Committee (HQAC) periodically
                  conducts and monitors:
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.4"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form7Field43"
                  value={form7Field43.value}
                  otherDetailsName={"form7Field43OtherDetails"}
                  options={[
                    "Hospital safety and quality facility audits",
                    "PTraining and awareness in Hospital infection control, Patient safety etc",
                    "Mock Drills",
                    "Hospital quality indicators",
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
                    7.5 Student and Employee Welfare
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
                  {/* <HelpTooltip title="[Tooltip for Field8]" /> */}
                </Box>

                <Typography variant="body1" gutterBottom>
                  7.5.1 The Institution has effective welfare measures for
                  teaching and non-teaching staff and other beneficiaries which
                  include the following:
                </Typography>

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
                    "Subsidized interest/interest free loans for student and employee welfare",
                    "Provisions/Reservations for employees' dependents in admission",
                    "Health and life insurance schemes",
                    "Scholarships for needy students, free ships/ fee waivers",
                    "CAS and other promotion avenues for faculty and staff",
                    "Any other, please specify",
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
                    7.6 Efforts for Employability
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
                    "Aptitude development",
                    "Communication development",
                    "Personality development",
                    "Life Skill workshops",
                    "Organizing pooled campus interviews / Job Fair/Placement Drives",
                    "Mentoring/Career counselling for Employability",
                    "Job-ready courses",
                    "Any other employability-related initiatives",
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
                  <Typography variant="h6">7.7 Grievance Handling</Typography>
                  <HelpTooltip title="Screen shots of user interfaces, related invoices, wherever applicable and institutional budget statements allocated for the heads of egovernance implementation may be" />
                </Box>
                <Typography variant="body1" gutterBottom>
                  7.7.1 The Institution has the following redressal cells to
                  resolve grievances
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
                    "Complaints committee",
                    "Anti Ragging Cell",
                    "Grievance redressal Cell",
                    "Access to e-Samadhan portal",
                    "Equal Opportunity like SC/ST, OBC/Minority cells etc.",
                    "Any other, please specify",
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
                  <Typography variant="h6">7.8 e-Governance</Typography>
                  <HelpTooltip title="Screen shots of user interfaces, related invoices, wherever applicable and institutional budget statements allocated for the heads of egovernance implementation may be" />
                </Box>
                <Typography variant="body1" gutterBottom>
                  7.8.1 The Institution has implemented policy on Digital India
                  and its e-governance activities are reflected through:
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["7.8"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form7Field8"
                  value={form7Field8.value}
                  otherDetailsName="form7Field8OtherDetails"
                  options={[
                    "NAD implementation",
                    "ABC implementation",
                    "Administration including complaint management and paperless office.",
                    "Finance and Accounts through digital systems",
                    "Use of e-governance/ institutional MIS/ERP or similar platform",
                    "Any other, please specify",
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
    </Grid>
  );
}

export default GovernanceAndAdministrationHSAFC;
