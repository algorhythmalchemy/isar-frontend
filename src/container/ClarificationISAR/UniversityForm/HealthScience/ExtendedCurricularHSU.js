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

import AutoFieldText from "@/components/InputFields/AutoFieldText";
import GlobalTemplateDownload from "@/components/GlobalTemplateDownload/GlobalTemplateDownload";
import HelpTooltip from "@/components/InputFields/HelpTool";
import InputTextField from "@/components/InputFields/InputTextField";
import LevelTableField from "@/components/InputFields/LevelTableField";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import SupportingDocument from "@/components/InputFields/SuportingDocument";
import YesNoField from "@/components/InputFields/YesNoField";

import { getExtendedCurricularEngagements } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";

import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const ExtendedCurricularHSU = ({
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

  const [form6Field1, errorForm6Field1] = useField("form6Field1");
  const [form6Field2, errorForm6Field2] = useField("form6Field2");
  const [form6Field3, errorForm6Field3] = useField("form6Field3");
  const [form6Field4, errorForm6Field4] = useField("form6Field4");
  const [form6Field5, errorForm6Field5] = useField("form6Field5");

  // Document arrays
  const [form6Field6Doc, errorForm6Field6Doc] = useField("form6Field6Doc");

  // Nested object arrays
  const [form6Field7, errorForm6Field7] = useField("form6Field7");
  const [form6Field8, errorForm6Field8] = useField("form6Field8");

  // Another document array
  const [form6Field9Doc, errorForm6Field9Doc] = useField("form6Field9Doc");

  // More arrays
  const [form6Field10, errorForm6Field10] = useField("form6Field10");
  const [form6Field11, errorForm6Field11] = useField("form6Field11");
  const [form6Field12, errorForm6Field12] = useField("form6Field12");
  const [form6Field12Doc, errorForm6Field12Doc] = useField("form6Field12Doc");
  const [form6Field13, errorForm6Field13] = useField("form6Field13");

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
      fetchExtendedCurricular();
    }
  }, [InstId, FieldId]);

  const fetchExtendedCurricular = async () => {
    try {
      const res = await getExtendedCurricularEngagements(
        InstId,
        API_VARIANT_TYPE?.UNIVERSITY
      );
      if (res) {
        setCountValue(6);

        // setFieldValue(
        //   "form6Field7",
        //   res?.sportsParticipation?.percentageOfStudentParticipated
        // );

        setFieldValue(
          "form6Field1",
          res?.domainRelatedEngagements?.supportingDocuments === null
            ? []
            : res?.domainRelatedEngagements?.supportingDocuments?.map(
                (item) => ({
                  optionId: item?.optionId,
                  documents: item,
                })
              )
        );

        setFieldValue(
          "form6Field2",
          res?.culturalEngagements?.supportingDocuments === null
            ? []
            : res?.culturalEngagements?.supportingDocuments?.map((item) => ({
                optionId: item?.optionId,
                documents: item,
              }))
        );

        setFieldValue(
          "form6Field3",
          res?.mentalWellbeing?.supportingDocuments === null
            ? []
            : res?.mentalWellbeing?.supportingDocuments?.map((item) => ({
                optionId: item?.optionId,
                documents: item,
              }))
        );

        setFieldValue("form6Field4", res?.valueEducation?.coursesCount);
        setFieldValue(
          "form6Field5",
          res?.valueEducation?.lecturesSeminarsCount
        );

        // if you still want the raw docs array
        setFieldValue(
          "form6Field6Doc",
          res?.valueEducation?.supportingDocuments || [
            { purpose: "", fileId: "", questionId: "6.4", previewUrl: "" },
          ]
        );

        setFieldValue("form6Field8", [
          res?.sportsParticipation?.participationData?.state,
          res?.sportsParticipation?.participationData?.regional,
          res?.sportsParticipation?.participationData?.national,
        ]);

        setFieldValue(
          "form6Field9Doc",
          res?.sportsParticipation?.supportingDocuments || [
            { purpose: "", fileId: "", questionId: "6.5", previewUrl: "" },
          ]
        );

        setFieldValue(
          "form6Field10",
          res?.communityAndHealth?.supportingDocuments === null
            ? []
            : res?.communityAndHealth?.communityFocus?.supportingDocuments?.map(
                (item) => ({
                  optionId: item?.optionId,
                  documents: item,
                })
              )
        );

        // other‑details field
        setFieldValue(
          "form6OtherCommunityDetails",
          res?.communityAndHealth?.communityFocus?.otherCommunityDetails
        );

        setFieldValue(
          "form6Field11",
          res?.communityAndHealth?.supportingDocuments === null
            ? []
            : res?.communityAndHealth?.healthRelated?.supportingDocuments?.map(
                (item) => ({
                  optionId: item?.optionId,
                  documents: item,
                })
              )
        );

        setFieldValue(
          "form6Field12",
          res?.communityAndHealth?.villageAdopted.isAdopted?.toString()
        );
        setFieldValue(
          "form6Field12Doc",
          res?.communityAndHealth?.villageAdopted?.supportingDocuments[0]
        );

        setFieldValue(
          "form6Field13",
          res?.communityAndHealth?.supportingDocuments === null
            ? []
            : res?.communityAndHealth?.legalAidCamps?.supportingDocuments?.map(
                (item) => ({
                  optionId: item?.optionId,
                  documents: item,
                })
              )
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Grid container direction="column" spacing={3}>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="6.1"
          key={"6.1"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("6.1 Domain-related Clubs and Activities")}
              </Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t("6.1.1 Institution has established domain-related clubs")}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["6.1"]?.review2?.reviewer2Decision ===
                      undefined ||
                    QuestionData?.["6.1"]?.review2?.reviewer2Decision !==
                      "rejected"
                  }
                  QuestionId="6.1"
                  name="form6Field1"
                  value={form6Field1.value}
                  options={[
                    t("Domain Clubs"),
                    t(
                      "Hackathons, Workshops, Seminars, any other activities conducted by the clubs"
                    ),
                    t(
                      "Participation of other institutions in the activities of the clubs"
                    ),
                    t(
                      "Involvement of Industry/Professional bodies in the activities of the clubs"
                    ),
                    t("None of the above"),
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["6.1"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`6.questions[6.1]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["6.1"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="6"
                  questionId="6.1"
                />
              )}

            {QuestionData?.["6.1"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["6.1"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["6.1"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="6.2"
          key={"6.2"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("6.2 Cultural Clubs, Activities and Festivals")}
              </Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t("6.2.1 Institution has established cultural clubs")}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["6.2"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="6.2"
                  name="form6Field2"
                  value={form6Field2.value}
                  options={[
                    t("Cultural Clubs"),
                    t(
                      "Ek Bharat Shreshta Bharat, Cultural activities, any other activities/festivals conducted by the clubs"
                    ),
                    t(
                      "Participation of other institutions in the activities of the clubs"
                    ),
                    t(
                      "Involvement of Cultural/Professional organizations in the activities of the clubs"
                    ),
                    t("None of the above"),
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["6.2"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`6.questions[6.2]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["6.2"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="6"
                  questionId="6.2"
                />
              )}

            {QuestionData?.["6.2"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["6.2"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["6.2"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="6.3"
          key={"6.3"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("6.3 Mental Well-being Clubs and Activities")}
              </Typography>
              <HelpTooltip
                title={t(
                  "Attendance certificates of selected student's and faculty members may be sought during verification"
                )}
              />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "6.3.1 Clubs and activities involved in promoting mental well-being of students/faculty/staff"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["6.3"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="6.3"
                  name="form6Field3"
                  value={form6Field3.value}
                  options={[
                    t("Yoga"),
                    t("Counselling"),
                    t("Meditation"),
                    t("Mentoring"),
                    t("Availability of trained counsellors"),
                    t("None of the above"),
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["6.3"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`6.questions[6.3]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["6.3"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="6"
                  questionId="6.3"
                />
              )}

            {QuestionData?.["6.3"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["6.3"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["6.3"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="6.4"
          key={"6.4"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">{t("6.4 Value Education")}</Typography>
              <HelpTooltip
                title={t(
                  "Attendance of student's participation may be sought during verificatio"
                )}
              />
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid>
                <Typography variant="h6">
                  {t(
                    "Activities which focus on inculcating values, ethics, morals, etc., during the last three years."
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "6.4.1 Number of courses on Value Education (credit/non-credit) during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form6Field4.name}
                    value={form6Field4.value}
                    label={t("Please Enter Number")}
                    disabled={
                      disabled ||
                      QuestionData?.["6.4"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "6.4.2 Number of lectures/seminars on Value Education during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form6Field5.name}
                    value={form6Field5.value}
                    label={t("Please Enter Number")}
                    disabled={
                      disabled ||
                      QuestionData?.["6.4"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "List of courses offers related to Value Education certified by the Head of the institution",
                          "Proofs for lectures/ seminars on Value Education",
                        ].map((item, index) => (
                          <li key={index}>{t(item)}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form6Field6Doc.value.map((item, idx) => (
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
                        QuestionData?.["6.4"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"6.4"}
                      nameFile={`form6Field6Doc[${idx}].fileId`}
                      namepreviewUrl={`form6Field6Doc[${idx}].previewUrl`}
                      namePurpose={`form6Field6Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                      onChange={(file) => {
                        const updated = form6Field6Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(
                          saveHSUniversityStep({ form6Field6Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form6Field6Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(
                          saveHSUniversityStep({ form6Field6Doc: updated })
                        );
                      }}
                    />
                    {form6Field6Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["6.4"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form6Field6Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {idx === form6Field6Doc.value.length - 1 &&
                      form6Field6Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["6.4"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() => handleAdd("form6Field6Doc", "6.4")}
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
            {QuestionData?.["6.4"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`6.questions[6.4]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["6.4"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="6"
                  questionId="6.4"
                />
              )}

            {QuestionData?.["6.4"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["6.4"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["6.4"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="6.5"
          key={"6.5"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t("6.5 Sports Clubs/Teams and Activities")}
                </Typography>
                <HelpTooltip
                  title={t(
                    "Random 5% sample (system generated) certificate of student's participation may be asked during validation"
                  )}
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"6.5"}
                  attributeType={"university"}
                />
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "6.5.1 Percentage of students who participated in sports events organized by other institutions at the State, Regional and National levels during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form6Field7.name}
                    value={form6Field7.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "6.5.1.1 Number of students who participated in sports events organized by other institutions at the State, Regional and National levels year-wise during the last three years"
                  )}
                </Typography>
                <LevelTableField
                  disabled={
                    disabled ||
                    QuestionData?.["6.5"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form6Field8"
                  value={values.form6Field8}
                  fieldKeys={["year1", "year2", "year3"]}
                  colLabels={[
                    t("Level"),
                    t("State"),
                    t("Regional"),
                    t("National"),
                  ]}
                  rowHeader={t("Number of students who participated")}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={t(
                      "Certified list of students who participated in sports events organized by other institutions at the State, Regional and National"
                    )}
                  />
                </Box>
                {form6Field9Doc.value.map((item, idx) => (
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
                        QuestionData?.["6.5"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"6.5"}
                      nameFile={`form6Field9Doc[${idx}].fileId`}
                      namepreviewUrl={`form6Field9Doc[${idx}].previewUrl`}
                      namePurpose={`form6Field9Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                      onChange={(file) => {
                        const updated = form6Field9Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(
                          saveHSUniversityStep({ form6Field9Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form6Field9Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(
                          saveHSUniversityStep({ form6Field9Doc: updated })
                        );
                      }}
                    />
                    {form6Field9Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["6.5"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form6Field9Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {idx === form6Field9Doc.value.length - 1 &&
                      form6Field9Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["6.5"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() => handleAdd("form6Field9Doc", "6.5")}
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
            {QuestionData?.["6.5"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`6.questions[6.5]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["6.5"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="6"
                  questionId="6.5"
                />
              )}

            {QuestionData?.["6.5"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["6.5"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["6.5"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="6.6"
          key={"6.6"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("6.6 Community Focused Activities")}
              </Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Sample Certified reports on the activities conducted may be asked",
                      "Geo-tagged Photographs, media articles for randomly selected social awareness activities conducted with dates and captions year-wise may be asked during verification",
                      "Relevant documents for adoption of villages, geotagged photographs may be asked during verification",
                    ].map((item, index) => (
                      <li key={index}>{t(item)}</li>
                    ))}
                  </ul>
                }
              />
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "6.6.1 Community focused social awareness activities conducted by the institution can be illustrated through"
                  )}
                </Typography>

                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["6.6"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="6.6.1"
                  name="form6Field10"
                  value={form6Field10.value}
                  otherDetailsName={"form6OtherCommunityDetails"}
                  options={[
                    t("Improved gender ratio"),
                    t("Improved GER"),
                    t("Clean Village"),
                    t("Disease-free village"),
                    t("Awareness on finiteness of resources"),
                    t("Constitutional awareness"),
                    t("Eco-friendly communities/villages"),
                    t("Improved literacy levels"),
                    t("Empowered women communities"),
                    t("School reach-out programmes"),
                    t("Energy literacy awareness"),
                    t("Electoral literacy"),
                    t(
                      "Any other to be specified (Social awareness and impact level to be added)"
                    ),
                    t("None of the above"),
                  ]}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t("6.6.2 Health and Hygiene-related activities")}
                </Typography>

                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["6.6"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="6.6.2"
                  name="form6Field11"
                  value={form6Field11.value}
                  options={[
                    t("Medical camps"),
                    t("Blood donation camps"),
                    t("Promoting village sports"),
                    t("Educating rural students"),
                    t("None of the above"),
                  ]}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t("6.6.3 Adoption of villages (such as UBA)")}
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorForm6Field5.touched && errorForm6Field5.error
                  )}
                >
                  <YesNoField
                    disabled={
                      disabled ||
                      QuestionData?.["6.6"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form6Field12.name}
                    value={form6Field12.value}
                  />
                  {errorForm6Field5.touched && errorForm6Field5.error && (
                    <FormHelperText>{errorForm6Field5.error}</FormHelperText>
                  )}
                </FormControl>
                {form6Field12?.value?.toString() == "true" && (
                  <Box>
                    <Box sx={{ display: "flex", mt: 2 }}>
                      <Typography>{t("Supporting Document")}</Typography>
                    </Box>
                    <SupportingDocument
                      disabled={
                        disabled ||
                        QuestionData?.["6.6"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"6.6.3"}
                      namePurpose={`${form6Field12Doc.name}.purpose`}
                      nameFile={`${form6Field12Doc.name}.fileId`}
                      namepreviewUrl={`${form6Field12Doc.name}.previewUrl`}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      fullWidth
                      title="Choose a file"
                      placeholder="upload supporting document"
                    />
                  </Box>
                )}
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "6.6.4 Counselling services to community/ patients in teaching hospitals in areas of"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["6.6"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="6.6.4"
                  name="form6Field13"
                  value={form6Field13.value}
                  otherDetailsName={"form6OtherCommunityDetails"}
                  options={[
                    t("Nutrition and Dietary counselling"),
                    t("Geriatric counselling"),
                    t("Counseling of caregivers"),
                    t("De-addiction"),
                    t("Organ/Body donation"),
                    t("Grief and Loss Counselling"),
                    t("None of the above"),
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["6.6"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`6.questions[6.6]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["6.6"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="6"
                  questionId="6.6"
                />
              )}

            {QuestionData?.["6.6"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["6.6"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["6.6"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default ExtendedCurricularHSU;
