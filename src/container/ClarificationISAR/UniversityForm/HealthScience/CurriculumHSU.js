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
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import SupportingDocument from "@/components/InputFields/SuportingDocument";
import YesNoField from "@/components/InputFields/YesNoField";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";
import { getCurriculum } from "@/container/IsarPages/ISARAPIServices";
import { useAuth } from "@/context/AuthContext";
import { API_VARIANT_TYPE } from "@/utils/constant";

const CurriculumHSU = ({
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

  const [form1Curriculum1, errorForm1Curriculum1] =
    useField("form1Curriculum1");
  const [form1Curriculum1Doc, errorForm1Curriculum1Doc] = useField(
    "form1Curriculum1Doc"
  );
  const [form1Curriculum2, errorForm1Curriculum2] =
    useField("form1Curriculum2");
  const [form1Curriculum3, errorForm1Curriculum3] =
    useField("form1Curriculum3");
  const [form1Curriculum4, errorForm1Curriculum4] =
    useField("form1Curriculum4");
  const [form1Curriculum6, errorForm1Curriculum6] =
    useField("form1Curriculum6");
  const [form1Curriculum17, errorForm1Curriculum17] =
    useField("form1Curriculum17");

  const [form1Curriculum7, errorForm1Curriculum7] =
    useField("form1Curriculum7");
  const [form1Curriculum71, errorForm1Curriculum71] =
    useField("form1Curriculum71");
  const [form1Curriculum7Doc, errorForm1Curriculum7Doc] = useField(
    "form1Curriculum7Doc"
  );

  const [form1Curriculum8, errorForm1Curriculum8] =
    useField("form1Curriculum8");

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

  const fetchCurriculum = async () => {
    try {
      const res = await getCurriculum(InstId, API_VARIANT_TYPE?.HS_UNIVERSITY);
      if (res) {
        setCountValue(8);

        // 1.1 Outcome-based curriculum
        setFieldValue(
          "form1Curriculum1",
          res?.outcomeBasedCurriculum?.isObeAligned.toString()
        );
        setFieldValue(
          "form1Curriculum1Doc",
          res?.outcomeBasedCurriculum?.supportingDocuments[0]
        );

        // 1.2 Stakeholder Participation
        setFieldValue(
          "form1Curriculum2",
          res?.stakeholderParticipation?.stakeholderDocuments?.map((item) => ({
            optionId: item?.optionId,
            documents: item,
          }))
        );

        // 1.3 Curriculum Flexibility
        setFieldValue(
          "form1Curriculum3",
          res.curriculumFlexibility?.flexibilityOptions[0]?.documents?.map(
            (item) => ({
              optionId: item?.optionId,
              documents: item,
            })
          )
        );

        // 1.4 Skill Orientation
        setFieldValue(
          "form1Curriculum4",
          res.skillOrientedPracticalAndIndustryFocus?.frameworkDocuments[0]?.documents?.map(
            (item) => ({
              optionId: item?.optionId,
              documents: item,
            })
          )
        );

        // 1.5 Indian Knowledge System
        setFieldValue(
          "form1Curriculum6",
          res.indianKnowledgeSystem?.promotionMethodDocuments[0]?.documents.map(
            (item) => ({
              optionId: item?.optionId,
              documents: item,
            })
          )
        );

        // 1.6 Online and Blended Learning
        setFieldValue(
          "form1Curriculum71",
          res?.onlineAndBlendedLearning?.onlineCoursesCount
        );
        // setFieldValue(
        //   "form1Curriculum7",
        //   res?.onlineAndBlendedLearning?.onlineCoursesPercentage || 0
        // );
        setFieldValue(
          "form1Curriculum7Doc",
          res?.onlineAndBlendedLearning?.supportingDocuments || [
            { purpose: "", fileId: "", questionId: "1.6", previewUrl: "" },
          ]
        );

        // 1.7 Inclusion of Cross-Cutting issues
        setFieldValue(
          "form1Curriculum17",
          res.inclusionofCrossCuttingIssues?.supportingDocuments[0]?.documents?.map(
            (item) => ({
              optionId: item?.optionId,
              documents: item,
            })
          )
        );

        // 1.8 Curriculum Revision
        setFieldValue(
          "form1Curriculum8",
          res.curricularEnrichment?.supportingDocuments[0]?.documents?.map(
            (item) => ({
              optionId: item?.optionId,
              documents: item,
            })
          )
        );
      } else {
        console.error("No data found");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Grid container direction="column" spacing={3}>
      {/* 1.1 Competency Based/Outcome-Based Curriculum */}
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
                {t("1.1 Competency Based/Outcome-Based Curriculum")}
              </Typography>
              <HelpTooltip
                title={t(
                  "Refer to the Glossary to understand the terminologies: Programme, Course, etc"
                )}
              />
            </Box>
            <Typography sx={{ mb: 1 }}>
              {t(
                "1.1.1 Is the Curriculum framework in alignment with Competency Based/Outcome Based Education (OBE) by defining POs, COs and PEOs / PSOs?"
              )}
            </Typography>
            <FormControl
              component="fieldset"
              error={Boolean(
                errorForm1Curriculum1.touched && errorForm1Curriculum1.error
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
                name={form1Curriculum1.name}
                value={form1Curriculum1.value}
              />
              {errorForm1Curriculum1.touched && errorForm1Curriculum1.error && (
                <FormHelperText>{errorForm1Curriculum1.error}</FormHelperText>
              )}
            </FormControl>
            {form1Curriculum1?.value?.toString() == "true" && (
              <Box>
                <Box sx={{ display: "flex", mt: 2 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={t(
                      "Approved Minutes of BoS/Academic Council / Senate meetings, highlighting the articulation of the POs, COs and PEOs / PSOs"
                    )}
                  />
                </Box>
                <SupportingDocument
                  disabled={
                    disabled ||
                    QuestionData?.["1.1"]?.review2?.reviewer2Decision ===
                      undefined ||
                    QuestionData?.["1.1"]?.review2?.reviewer2Decision !==
                      "rejected"
                  }
                  QuestionId={"1.1"}
                  namePurpose={`${form1Curriculum1Doc.name}.purpose`}
                  nameFile={`${form1Curriculum1Doc.name}.fileId`}
                  namepreviewUrl={`${form1Curriculum1Doc.name}.previewUrl`}
                  acceptedFileTypes=".pdf,.xls,.xlsx"
                  maxFileSizeMB={10}
                  fullWidth
                  title="Choose a file"
                  placeholder="Choose a file"
                />
              </Box>
            )}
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

      {/* 1.2 Stakeholder Participation */}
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
                    {t("1.2 Stakeholder Participation")}
                  </Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Only feedback concerned with curriculum design will be considered",
                          "Feedback from Affiliated Colleges (Point “e”) is not applicable to Unitary Universities",
                        ]?.map((item, index) => (
                          <li key={index}>{t(item)}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "1.2.1 Inputs on curriculum design received from the following stakeholders were analyzed and incorporated into the curriculum during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <MultiSelectCheckboxField
                    disabled={
                      disabled ||
                      QuestionData?.["1.2"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.2"]?.review2?.reviewer2Decision !==
                        "rejected"
                    }
                    QuestionId={"1.2"}
                    name="form1Curriculum2"
                    value={form1Curriculum2.value}
                    options={[
                      t("Students"),
                      t("Teachers"),
                      t("Employers / Industry"),
                      t("Alumni"),
                      t("Feedback from Affiliated Colleges"),
                      t("None of the above"),
                    ]}
                  />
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

      {/* 1.3 Curriculum Flexibility */}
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
                {t("1.3 Curriculum Flexibility")}
              </Typography>
              <HelpTooltip
                title={t(
                  "Sample evidence may be sought during verification for the claims made"
                )}
              />
            </Box>
            <Typography sx={{ mb: 1 }}>
              {t(
                "1.3.1 Curriculum flexibility is reflected through the following"
              )}
            </Typography>
            <FormControl component="fieldset">
              <MultiSelectCheckboxField
                disabled={
                  disabled ||
                  QuestionData?.["1.3"]?.review2?.reviewer2Decision ===
                    undefined ||
                  QuestionData?.["1.3"]?.review2?.reviewer2Decision !==
                    "rejected"
                }
                QuestionId={"1.3"}
                name="form1Curriculum3"
                value={form1Curriculum3.value}
                options={[
                  t("Choice Based Credit System (CBCS)"),
                  t("Multiple Entry and Multiple Exit (MEME)"),
                  t("Academic Bank of Credits"),
                  t("Major / Minor Options"),
                  t("Use of Bharatiya Bhashas in Learning and Teaching"),
                  t("Open Electives"),
                  t("None of the above"),
                ]}
              />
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

      {/* 1.4 Skill-Oriented, Practical and Industry Focus */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="1.4"
          key={"1.4"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("1.4 Skill-Oriented, Practical and Industry Focus")}
              </Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "1.4.1 Number of skill-based academic programmes which provide opportunities for"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <MultiSelectCheckboxField
                    disabled={
                      disabled ||
                      QuestionData?.["1.4"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.4"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    QuestionId={"1.4"}
                    name="form1Curriculum4"
                    value={form1Curriculum4.value}
                    options={[
                      t("Externships"),
                      t("Observership"),
                      t("Industry integrated programmes"),
                      t("Cultural immersion programmes"),
                    ]}
                  />
                </FormControl>
              </Grid>
            </Grid>
            {QuestionData?.["1.4"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`1.questions[1.4]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["1.4"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="1"
                  questionId="1.4"
                />
              )}

            {QuestionData?.["1.4"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["1.4"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["1.4"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 1.5 Indian Knowledge System */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="1.5"
          key={"1.5"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("1.5 Indian Knowledge System")}
              </Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Only activities related to IKS to be claimed",
                      "Report should consists photographs, circulars, notifications, correspondence",
                    ].map((item, index) => (
                      <li key={index}>{t(item)}</li>
                    ))}
                  </ul>
                }
              />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "1.5.1 The promotion of Indian Knowledge System (IKS) is done through"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <MultiSelectCheckboxField
                    disabled={
                      disabled ||
                      QuestionData?.["1.5"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.5"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    QuestionId={"1.5"}
                    name="form1Curriculum6"
                    value={form1Curriculum6.value}
                    options={[
                      t("Guest lectures on IKS"),
                      t("Workshops/seminars on IKS"),
                      t("Components of IKS in core curriculum"),
                      t("None of the above"),
                    ]}
                  />
                </FormControl>
              </Grid>
            </Grid>
            {QuestionData?.["1.5"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`1.questions[1.5]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["1.5"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="1"
                  questionId="1.5"
                />
              )}

            {QuestionData?.["1.5"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["1.5"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["1.5"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 1.6 Online and Blended Learning */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="1.6"
          key={"1.6"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t("1.6 Online and Blended Learning")}
                </Typography>
                <HelpTooltip
                  title={t(
                    "Random 5% sample (system generated) list of students enrolled and course completion certificates may be sought during verification"
                  )}
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"1.7"}
                  attributeType={"university"}
                />
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "1.6.1 Percentage of online courses offered through SWAYAM / SWAYAM Plus and other platforms recognized by the University, and credited into the curriculum during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form1Curriculum7.name}
                    value={form1Curriculum7.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "1.6.1.1 Number of online courses offered through SWAYAM / SWAYAM Plus and other platforms recognized by the University, and credited into the curriculum during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["1.6"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.6"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form1Curriculum71.name}
                    value={form1Curriculum71.value}
                    label={t("Please Enter Number")}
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
                          "List of courses with a focus on creditization of Online and Blended Learning (without repeat count) certified by the competent authority",
                          "Approved Minutes of BoS / Academic Council or Senate meetings for creditization",
                        ].map((item, index) => (
                          <li key={index}>{t(item)}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form1Curriculum7Doc?.value?.map((item, idx) => (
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
                        QuestionData?.["1.6"]?.review2?.reviewer2Decision ===
                          undefined ||
                        QuestionData?.["1.6"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"1.6"}
                      nameFile={`form1Curriculum7Doc[${idx}].fileId`}
                      namepreviewUrl={`form1Curriculum7Doc[${idx}].previewUrl`}
                      namePurpose={`form1Curriculum7Doc[${idx}].purpose`}
                      value={item.fileItem}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                      onChange={(file) => {
                        const updated = form1Curriculum7Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileItem: file } : d
                        );
                        dispatch(
                          saveHSUniversityStep({ form1Curriculum7Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form1Curriculum7Doc.value.map((d, i) =>
                          i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(
                          saveHSUniversityStep({ form1Curriculum7Doc: updated })
                        );
                      }}
                    />

                    {form1Curriculum7Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["1.6"]?.review2?.reviewer2Decision ===
                            undefined ||
                          QuestionData?.["1.6"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form1Curriculum7Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form1Curriculum7Doc.value.length - 1 &&
                      form1Curriculum7Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["1.6"]?.review2
                              ?.reviewer2Decision === undefined ||
                            QuestionData?.["1.6"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form1Curriculum7Doc", "1.6")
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
            {QuestionData?.["1.6"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`1.questions[1.6]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["1.6"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="1"
                  questionId="1.6"
                />
              )}

            {QuestionData?.["1.6"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["1.6"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["1.6"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 1.7 Inclusion of Cross-Cutting issues */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="1.7"
          key={"1.7"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("1.7 Inclusion of Cross-Cutting issues")}
              </Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "1.7.1 The institute seamlessly integrates cross-cutting issues relevant to the professional development of the learner in curriculum by incorporating"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <MultiSelectCheckboxField
                    disabled={
                      disabled ||
                      QuestionData?.["1.7"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.7"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    QuestionId={"1.7"}
                    name="form1Curriculum17"
                    value={form1Curriculum17.value}
                    options={[
                      t("Foundation course"),
                      t(
                        "Integration of various specialities for a holistic approach to health care"
                      ),
                      t(
                        "Early clinical exposure in hospital and community settings"
                      ),
                      t(
                        "Interdisciplinary /Transdisciplinary in AI, ML, IOT, 3D Printing, Computational Biology, Robotics, Bio-Informatics, Cloud Computing, Data analytics, Ayurveda Biology, etc., across all programmes"
                      ),
                      t(
                        "Opportunities for community-based learning (Example: FAP, DRP)"
                      ),
                      t("None of the above"),
                    ]}
                  />
                </FormControl>
              </Grid>
            </Grid>
            {QuestionData?.["1.7"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`1.questions[1.7]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["1.7"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="1"
                  questionId="1.7"
                />
              )}

            {QuestionData?.["1.7"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["1.7"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["1.7"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 1.8 Curricular Enrichment */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="1.8"
          key={"1.8"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("1.8 Curricular Enrichment")}
              </Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "1.8.1 Institute effectively facilitates the development of special Competencies in the learners in all its programmes relating to"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <MultiSelectCheckboxField
                    disabled={
                      disabled ||
                      QuestionData?.["1.8"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.8"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    QuestionId={"1.8"}
                    name="form1Curriculum8"
                    value={form1Curriculum8.value}
                    options={[
                      t("Attitude, Ethics Communication and Humanities"),
                      t("Constitutional values and civic responsibilities"),
                      t(
                        "Clinical clerkship (learner-doctor method of clinical training) to expose every learner to all aspects of clinical care"
                      ),
                      t(
                        "Knowledge and complimentary role of Indian system of Medicine in healthcare"
                      ),
                      t("None of the above"),
                    ]}
                  />
                </FormControl>
              </Grid>
            </Grid>
            {QuestionData?.["1.8"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`1.questions[1.8]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["1.8"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="1"
                  questionId="1.8"
                />
              )}

            {QuestionData?.["1.8"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["1.8"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["1.8"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default CurriculumHSU;
