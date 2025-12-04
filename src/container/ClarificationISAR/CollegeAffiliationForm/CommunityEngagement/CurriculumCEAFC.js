import React, { useEffect } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";

import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

import { useDispatch } from "react-redux";
import { useField, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";

import HelpTooltip from "@/components/InputFields/HelpTool";
import InputTextField from "@/components/InputFields/InputTextField";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import SupportingDocument from "@/components/InputFields/SuportingDocument";

import { getCurriculum } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";
import YesNoField from "@/components/InputFields/YesNoField";

const CurriculumCEAFC = ({
  SubmitForm,
  setCountValue,
  disabled,
  QuestionData,
  Ref,
  FieldId,
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [form1CurriculumAcademic, errorForm1CurriculumAcademic] = useField(
    "form1CurriculumAcademic"
  );
  const [form1CurriculumAcademicDoc, errorForm1CurriculumAcademicDoc] =
    useField("form1CurriculumAcademicDoc");
  const [form1CurriculumIndian, errorForm1CurriculumIndian] = useField(
    "form1CurriculumIndian"
  );
  const [form1CurriculumFeedback, errorForm1CurriculumFeedback] = useField(
    "form1CurriculumFeedback"
  );

  // New fields for 1.1.2 and 1.1.3
  const [form1CertificateCourses, errorForm1CertificateCourses] = useField(
    "form1CertificateCourses"
  );
  const [form1CertificateCoursesDoc, errorForm1CertificateCoursesDoc] =
    useField("form1CertificateCoursesDoc");

  const [form1CommunityProjects, errorForm1CommunityProjects] = useField(
    "form1CommunityProjects"
  );
  const [form1CommunityProjectsDoc, errorForm1CommunityProjectsDoc] = useField(
    "form1CommunityProjectsDoc"
  );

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

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchCurriculum();
    }
  }, [InstId, FieldId]);

  const fetchCurriculum = () => {
    getCurriculum(InstId, API_VARIANT_TYPE?.CE_COLLEGE)
      .then((res) => {
        if (res) {
          setCountValue(3);

          setFieldValue(
            "form1CurriculumAcademic",
            res?.academicEnrichment?.nonCreditCoursesCount
          );
          setFieldValue(
            "form1CurriculumAcademicDoc",
            res?.academicEnrichment?.supportingDocuments
          );
          setFieldValue(
            "form1CertificateCourses",
            res?.academicEnrichment?.communityCourses?.communityCoursesCount
          );
          setFieldValue(
            "form1CertificateCoursesDoc",
            res?.academicEnrichment?.communityCourses?.supportingDocuments
          );
          setFieldValue(
            "form1CommunityProjects",
            res?.academicEnrichment?.nonCreditedProjects?.hasNonCreditCommunityProjects.toString()
          );
          setFieldValue(
            "form1CommunityProjectsDoc",
            res?.academicEnrichment?.nonCreditedProjects?.supportingDocuments[0]
          );

          setFieldValue(
            "form1CurriculumIndian",
            res?.indianKnowledgeSystem?.supportingDocuments?.map(
              (item, index) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          setFieldValue(
            "form1CurriculumFeedback",
            res?.feedbackToAffiliatingUniversity?.supportingDocuments?.map(
              (item, index) => ({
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
      {/* 1.1 Academic 	Enrichment */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="1.1"
          key={"1.1"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("1.1 Academic Enrichment")}
              </Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      t("Random 5% sample (system generated) will be asked"),
                      t(
                        "Renaming/minor changes in the course content not to be claimed"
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
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "1.1.1 Number of non-credit (Value-added courses outside the curriculum) courses offered during the last three years."
                  )}
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorForm1CurriculumAcademic.touched &&
                      errorForm1CurriculumAcademic.error
                  )}
                >
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["1.1"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.1"]?.review2?.reviewer2Decision !==
                        "rejected"
                    }
                    name={form1CurriculumAcademic.name}
                    value={form1CurriculumAcademic.value}
                  />
                  {errorForm1CurriculumAcademic.touched &&
                    errorForm1CurriculumAcademic.error && (
                      <FormHelperText>
                        {errorForm1CurriculumAcademic.error}
                      </FormHelperText>
                    )}
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          t(
                            "List of newly introduced or revised courses (without repeat count) certified by the competent authority"
                          ),
                          t(
                            "Extract of the relevant part/para of Approved Minutes of BoS / Academic Council or Senate meetings for courses introduced or revised, certified by the competent authority"
                          ),
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form1CurriculumAcademicDoc.value.map((item, idx) => (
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
                        QuestionData?.["1.1"]?.review2?.reviewer2Decision ===
                          undefined ||
                        QuestionData?.["1.1"]?.review2?.reviewer2Decision !==
                          "rejected"
                      }
                      QuestionId={"1.8"}
                      nameFile={`form1CurriculumAcademicDoc[${idx}].fileId`}
                      namepreviewUrl={`form1CurriculumAcademicDoc[${idx}].previewUrl`}
                      namePurpose={`form1CurriculumAcademicDoc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                    />

                    {form1CurriculumAcademicDoc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["1.1"]?.review2?.reviewer2Decision ===
                            undefined ||
                          QuestionData?.["1.1"]?.review2?.reviewer2Decision !==
                            "rejected"
                        }
                        size="small"
                        onClick={() =>
                          handleRemove("form1CurriculumAcademicDoc", idx)
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form1CurriculumAcademicDoc.value.length - 1 &&
                      form1CurriculumAcademicDoc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["1.1"]?.review2
                              ?.reviewer2Decision === undefined ||
                            QuestionData?.["1.1"]?.review2
                              ?.reviewer2Decision !== "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form1CurriculumAcademicDoc", "1.8.1")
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
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "1.1.2 Number of certificate courses with community focus"
                  )}
                </Typography>
                <FormControl
                  component="fieldset"
                  fullWidth
                  error={Boolean(
                    errorForm1CertificateCourses.touched &&
                      errorForm1CertificateCourses.error
                  )}
                >
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["1.1"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.1"]?.review2?.reviewer2Decision !==
                        "rejected"
                    }
                    name={form1CertificateCourses.name}
                    value={form1CertificateCourses.value}
                  />
                  {errorForm1CertificateCourses.touched &&
                    errorForm1CertificateCourses.error && (
                      <FormHelperText>
                        {errorForm1CertificateCourses.error}
                      </FormHelperText>
                    )}
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          t("List of certificate courses with community focus"),
                          t("Brochures or other relevant documents"),
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {values.form1CertificateCoursesDoc &&
                  Array.isArray(values.form1CertificateCoursesDoc) &&
                  values.form1CertificateCoursesDoc.map((item, idx) => (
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
                          QuestionData?.["1.1"]?.review2?.reviewer2Decision ===
                            undefined ||
                          QuestionData?.["1.1"]?.review2?.reviewer2Decision !==
                            "rejected"
                        }
                        QuestionId={"1.1.2"}
                        nameFile={`form1CertificateCoursesDoc[${idx}].fileId`}
                        namepreviewUrl={`form1CertificateCoursesDoc[${idx}].previewUrl`}
                        namePurpose={`form1CertificateCoursesDoc[${idx}].purpose`}
                        value={item.fileId}
                        acceptedFileTypes=".pdf,.xls,.xlsx"
                        maxFileSizeMB={10}
                        title="Choose a file"
                        placeholder="Upload relevant documents"
                      />

                      {values.form1CertificateCoursesDoc.length > 1 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["1.1"]?.review2
                              ?.reviewer2Decision === undefined ||
                            QuestionData?.["1.1"]?.review2
                              ?.reviewer2Decision !== "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleRemove("form1CertificateCoursesDoc", idx)
                          }
                          sx={{ ml: 1, color: "error.main" }}
                          aria-label="Remove this document"
                        >
                          <DeleteOutlineOutlinedIcon fontSize="small" />
                        </IconButton>
                      )}

                      {idx === values.form1CertificateCoursesDoc.length - 1 &&
                        values.form1CertificateCoursesDoc.length < 5 && (
                          <IconButton
                            disabled={
                              disabled ||
                              QuestionData?.["1.1"]?.review2
                                ?.reviewer2Decision === undefined ||
                              QuestionData?.["1.1"]?.review2
                                ?.reviewer2Decision !== "rejected"
                            }
                            size="small"
                            onClick={() =>
                              handleAdd("form1CertificateCoursesDoc", "1.1.2.1")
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
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "1.1.3 Does the institution encourage non credited projects on community issues?"
                  )}
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorForm1CommunityProjects.touched &&
                      errorForm1CommunityProjects.error
                  )}
                >
                  <YesNoField
                    disabled={
                      disabled ||
                      QuestionData?.["1.1"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.1"]?.review2?.reviewer2Decision !==
                        "rejected"
                    }
                    name={form1CommunityProjects.name}
                    value={form1CommunityProjects.value}
                  />
                  {errorForm1CommunityProjects.touched &&
                    errorForm1CommunityProjects.error && (
                      <FormHelperText>
                        {errorForm1CommunityProjects.error}
                      </FormHelperText>
                    )}
                </FormControl>
                {values.form1CommunityProjects?.toString() === "true" && (
                  <Box sx={{ mt: 2 }}>
                    <Box sx={{ display: "flex" }}>
                      <Typography>{t("Supporting Document")}</Typography>
                    </Box>
                    <SupportingDocument
                      disabled={
                        disabled ||
                        QuestionData?.["1.1"]?.review2?.reviewer2Decision ===
                          undefined ||
                        QuestionData?.["1.1"]?.review2?.reviewer2Decision !==
                          "rejected"
                      }
                      QuestionId={"1.1.3"}
                      namePurpose={`${form1CommunityProjectsDoc.name}.purpose`}
                      nameFile={`${form1CommunityProjectsDoc.name}.fileId`}
                      namepreviewUrl={`${form1CommunityProjectsDoc.name}.previewUrl`}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      fullWidth
                      title="Choose a file"
                      placeholder="Upload relevant documents"
                    />
                  </Box>
                )}
              </Grid>
            </Grid>
            {QuestionData?.["1.1"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`1.questions[1.1]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["1.1"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="1"
                  questionId="1.1"
                />
              )}

            {QuestionData?.["1.1"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["1.1"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["1.1"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 1.2 Indian 	Knowledge System */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="1.2"
          key={"1.2"}
          ref={Ref}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    {t("1.2 Indian Knowledge System")}
                  </Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          t(
                            "Only feedback concerned with curriculum design will be considered"
                          ),
                          t(
                            "Feedback from Affiliated Colleges (Point “e”) is not applicable to Unitary Universities"
                          ),
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "1.2.1 The promotion of Indian Knowledge System (IKS) is through"
                  )}
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorForm1CurriculumIndian.touched &&
                      errorForm1CurriculumIndian.error
                  )}
                >
                  {/* Pass only the string name (not value) */}
                  <MultiSelectCheckboxField
                    disabled={
                      disabled ||
                      QuestionData?.["1.2"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.2"]?.review2?.reviewer2Decision !==
                        "rejected"
                    }
                    QuestionId={"1.2"}
                    name={form1CurriculumIndian.name}
                    value={form1CurriculumIndian.value}
                    options={[
                      t("Guest lectures on IKS"),
                      t("Seminars/ Workshops on IKS"),
                      t(
                        "Certificate courses related to preserving local knowledge/skills"
                      ),
                      t("None of the above"),
                    ]}
                  />
                  {errorForm1CurriculumIndian.touched &&
                    errorForm1CurriculumIndian.error && (
                      <FormHelperText>
                        {errorForm1CurriculumIndian.error}
                      </FormHelperText>
                    )}
                </FormControl>
              </Grid>
            </Grid>
            {QuestionData?.["1.2"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`1.questions[1.2]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["1.2"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="1"
                  questionId="1.2"
                />
              )}

            {QuestionData?.["1.2"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["1.2"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["1.2"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 1.3 Feedback to the affiliating University*/}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="1.3"
          key={"1.3"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("1.3 Feedback to the affiliating University")}
              </Typography>
              <HelpTooltip
                title={t(
                  "Sample evidence may be sought during verification for the claims made"
                )}
              />
            </Box>
            <Typography sx={{ mb: 1 }}>
              {t(
                "Institution obtains feedback on the curriculum from the following stakeholders, and comprehensive feedback is submitted to the University"
              )}
            </Typography>

            <FormControl
              component="fieldset"
              error={Boolean(
                errorForm1CurriculumFeedback.touched &&
                  errorForm1CurriculumFeedback.error
              )}
            >
              <MultiSelectCheckboxField
                disabled={
                  disabled ||
                  QuestionData?.["1.3"]?.review2?.reviewer2Decision ===
                    undefined ||
                  QuestionData?.["1.3"]?.review2?.reviewer2Decision !==
                    "rejected"
                }
                QuestionId={"1.3"}
                name={form1CurriculumFeedback.name}
                value={form1CurriculumFeedback.value}
                options={[
                  t("Students"),
                  t("Teachers"),
                  t("Employers / Industry"),
                  t("Alumni"),
                  t("None of the above"),
                ]}
              />
              {errorForm1CurriculumFeedback.touched &&
                errorForm1CurriculumFeedback.error && (
                  <FormHelperText>
                    {errorForm1CurriculumFeedback.error}
                  </FormHelperText>
                )}
            </FormControl>
            {QuestionData?.["1.3"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`1.questions[1.3]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["1.3"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="1"
                  questionId="1.3"
                />
              )}

            {QuestionData?.["1.3"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["1.3"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["1.3"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default CurriculumCEAFC;
