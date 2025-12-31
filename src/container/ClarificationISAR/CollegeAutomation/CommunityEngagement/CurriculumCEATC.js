import React, { useEffect, useState } from "react";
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
import { useField, useFormikContext } from "formik";

import AutoFieldText from "@/components/InputFields/AutoFieldText";
import GlobalTemplateDownload from "@/components/GlobalTemplateDownload/GlobalTemplateDownload";
import HelpTooltip from "@/components/InputFields/HelpTool";
import InputTextField from "@/components/InputFields/InputTextField";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import RadioWithSupportDoc from "@/components/InputFields/RadioWithSupportDoc";
import SupportingDocument from "@/components/InputFields/SuportingDocument";
import YesNoField from "@/components/InputFields/YesNoField";
import NaaCLoader from "@/components/NaaCLoader";

import { getCurriculum } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const CurriculumCEATC = ({
  SubmitForm,
  setCountValue,
  disabled,
  QuestionData,
  Ref,
  FieldId,
}) => {
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;
  const [loading, setLoading] = useState(false);

  const { values, setFieldValue } = useFormikContext();

  const [form1Curriculum1, errorForm1Curriculum1] =
    useField("form1Curriculum1");
  const [form1Curriculum1Doc, errorForm1Curriculum1Doc] = useField(
    "form1Curriculum1Doc"
  );
  const [form1Curriculum1_2, errorForm1Curriculum1_2] =
    useField("form1Curriculum1_2");
  const [form1Curriculum1_2Doc, errorForm1Curriculum1_2Doc] = useField(
    "form1Curriculum1_2Doc"
  );
  const [form1Curriculum1_3, errorForm1Curriculum1_3] =
    useField("form1Curriculum1_3");
  const [form1Curriculum1_3Doc, errorForm1Curriculum1_3Doc] = useField(
    "form1Curriculum1_3Doc"
  );

  const [form1Curriculum2, errorForm1Curriculum2] =
    useField("form1Curriculum2");
  const [form1Curriculum3, errorForm1Curriculum3] =
    useField("form1Curriculum3");

  const [form1Curriculum41, errorForm1Curriculum41] =
    useField("form1Curriculum41");
  const [form1Curriculum42, errorForm1Curriculum42] =
    useField("form1Curriculum42");
  const [form1Curriculum43, errorForm1Curriculum43] =
    useField("form1Curriculum43");
  const [form1Curriculum44, errorForm1Curriculum44] =
    useField("form1Curriculum44");
  const [form1Curriculum45, errorForm1Curriculum45] =
    useField("form1Curriculum45");
  const [form1Curriculum46, errorForm1Curriculum46] =
    useField("form1Curriculum46");
  const [form1Curriculum47, errorForm1Curriculum47] =
    useField("form1Curriculum47");

  const [form1Curriculum4Doc, errorForm1Curriculum4Doc] = useField(
    "form1Curriculum4Doc"
  );

  const [form1Curriculum5, errorForm1Curriculum5] =
    useField("form1Curriculum5");
  const [form1Curriculum6, errorForm1Curriculum6] =
    useField("form1Curriculum6");

  const [form1Curriculum7, errorForm1Curriculum7] =
    useField("form1Curriculum7");
  const [form1Curriculum71, errorForm1Curriculum71] =
    useField("form1Curriculum71");
  const [form1Curriculum7Doc, errorForm1Curriculum7Doc] = useField(
    "form1Curriculum7Doc"
  );

  const [form1Curriculum8, errorForm1Curriculum8] =
    useField("form1Curriculum8");
  const [form1Curriculum81, errorForm1Curriculum81] =
    useField("form1Curriculum81");
  const [form1Curriculum82, errorForm1Curriculum82] =
    useField("form1Curriculum82");
  const [form1Curriculum82_1, errorForm1Curriculum82_1] = useField(
    "form1Curriculum82_1"
  );

  const [form1Curriculum84, errorForm1Curriculum84] =
    useField("form1Curriculum84");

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
    setLoading(true);

    getCurriculum(InstId, API_VARIANT_TYPE?.CE_AUTO_COLLEGE)
      .then((res) => {
        if (res) {
          setCountValue(8);

          // 1.1 Outcome-based curriculum
          setFieldValue(
            "form1Curriculum1",
            res?.outcomeBasedCurriculum?.isObeAligned?.toString()
          );
          setFieldValue(
            "form1Curriculum1Doc",
            res?.outcomeBasedCurriculum?.supportingDocuments !== null &&
              res?.outcomeBasedCurriculum?.supportingDocuments?.length > 0
              ? res?.outcomeBasedCurriculum?.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    optionId: "",
                    questionId: "1.1.1",
                    previewUrl: "",
                  },
                ]
          );
          setFieldValue(
            "form1Curriculum1_2",
            res?.outcomeBasedCurriculum?.courseComponents?.hasCourseComponents?.toString()
          );
          setFieldValue(
            "form1Curriculum1_2Doc",
            res?.outcomeBasedCurriculum?.courseComponents
              ?.supportingDocuments !== null &&
              res?.outcomeBasedCurriculum?.courseComponents?.supportingDocuments
                ?.length > 0
              ? res?.outcomeBasedCurriculum?.courseComponents
                  ?.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    optionId: "",
                    questionId: "1.1.2",
                    previewUrl: "",
                  },
                ]
          );
          setFieldValue(
            "form1Curriculum1_3",
            res?.outcomeBasedCurriculum?.fieldProject?.hasProvisionForFieldProject?.toString()
          );
          setFieldValue(
            "form1Curriculum1_3Doc",
            res?.outcomeBasedCurriculum?.fieldProject?.supportingDocuments !==
              null &&
              res?.outcomeBasedCurriculum?.fieldProject?.supportingDocuments
                ?.length > 0
              ? res?.outcomeBasedCurriculum?.fieldProject?.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    optionId: "",
                    questionId: "1.1.3",
                    previewUrl: "",
                  },
                ]
          );
          // 1.2 Stakeholder Participation
          setFieldValue(
            "form1Curriculum2",
            res?.stakeholderParticipation?.stakeholderDocuments?.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          // 1.3 Curriculum Flexibility
          setFieldValue(
            "form1Curriculum3",
            res?.curriculumFlexibility?.flexibilityOptions[0]?.documents?.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          setFieldValue(
            "form1Curriculum42",
            res?.practicalAndIndustryFocus?.skillBasedCoursesCount
          );

          setFieldValue(
            "form1Curriculum44",
            res?.practicalAndIndustryFocus?.programsWithProjectsCount
          );
          setFieldValue(
            "form1Curriculum45",
            res?.practicalAndIndustryFocus?.totalProgramsCount
          );
          // 1.4.3
          setFieldValue(
            "form1Curriculum46",
            res?.practicalAndIndustryFocus?.totalProgramsCount_2
          );
          // 1.4.3.1
          setFieldValue(
            "form1Curriculum47",
            res?.practicalAndIndustryFocus?.communityEngagementProgramsCount
          );
          setFieldValue(
            "form1Curriculum4Doc",
            res?.practicalAndIndustryFocus?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "1.4", previewUrl: "" },
            ]
          );

          // 1.5 Skill Orientation
          setFieldValue(
            "form1Curriculum5",
            res?.skillOrientation?.frameworkDocuments[0]?.documents.map(
              (item, index) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          // 1.6 Indian Knowledge System
          setFieldValue(
            "form1Curriculum6",
            res?.indianKnowledgeSystem?.promotionMethodDocuments[0]?.documents.map(
              (item, index) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          // 1.7 Online and Blended Learning
          setFieldValue(
            "form1Curriculum71",
            res?.onlineAndBlendedLearning?.onlineCoursesCount
          );

          setFieldValue(
            "form1Curriculum7Doc",
            res?.onlineAndBlendedLearning?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "1.7", previewUrl: "" },
            ]
          );

          setFieldValue(
            "form1Curriculum81",
            res?.curriculumRevision?.revisedCoursesCount
          );
          setFieldValue(
            "form1Curriculum82",
            res?.curriculumRevision?.revisedCommunityCoursesPercentage
          );
          setFieldValue(
            "form1Curriculum82_1",
            res?.curriculumRevision?.revisedWithCommunityCoursesCount || 0
          );
          setFieldValue(
            "form1Curriculum84",
            res?.curriculumRevision?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "1.8", previewUrl: "" },
            ]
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
      {/* 1.1 Outcome-based curriculum */}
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
                {"1.1 Outcome-based curriculum"}
              </Typography>
              <HelpTooltip
                title={
                  "Refer to the Glossary to understand the terminologies: Programme, Course, etc"
                }
              />
            </Box>
            <Typography gutterBottom>
              {
                "1.1.1 Is the Curriculum framework in alignment with Outcome Based Education (OBE) by defining POs, COs & PEOs / PSOs?"
              }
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
            {values.form1Curriculum1?.toString() == "true" &&
              form1Curriculum1Doc.value.map((item, idx) => (
                <Box key={idx}>
                  <Box sx={{ display: "flex", mt: 2 }}>
                    <Typography>{"Supporting Document"}</Typography>
                    <HelpTooltip
                      title={
                        "Approved Minutes of BoS/Academic Council / Senate meetings, highlighting the articulation of the POs, COs and PEOs/PSOs"
                      }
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
                    QuestionId={"1.1.1"}
                    nameFile={`form1Curriculum1Doc[${idx}].fileId`}
                    namepreviewUrl={`form1Curriculum1Doc[${idx}].previewUrl`}
                    namePurpose={`form1Curriculum1Doc[${idx}].purpose`}
                    value={item.fileId}
                    acceptedFileTypes=".pdf,.xls,.xlsx"
                    maxFileSizeMB={10}
                    title="Choose a file"
                    placeholder="upload supporting document"
                  />
                </Box>
              ))}
            {/*  New Section for 1.1.2 */}
            <Box mt={4}>
              <Typography gutterBottom>
                {
                  "1.1.2 Does the curriculum framework have courses/components in courses with community focus?"
                }
              </Typography>
              <FormControl
                component="fieldset"
                error={Boolean(
                  errorForm1Curriculum1_2.touched &&
                    errorForm1Curriculum1_2.error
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
                  name={form1Curriculum1_2.name}
                  value={form1Curriculum1_2.value}
                />
                {errorForm1Curriculum1_2.touched &&
                  errorForm1Curriculum1_2.error && (
                    <FormHelperText>
                      {errorForm1Curriculum1_2.error}
                    </FormHelperText>
                  )}
              </FormControl>

              {values.form1Curriculum1_2?.toString() == "true" &&
                form1Curriculum1_2Doc.value.map((item, idx) => (
                  <Box key={idx}>
                    <Box sx={{ display: "flex", mt: 2 }}>
                      <Typography>{"Supporting Document"}</Typography>
                      <HelpTooltip
                        title={
                          "Approved Minutes of BoS/Academic Council / Senate meetings, highlighting the articulation of the POs, COs and PEOs/PSOs"
                        }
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
                      QuestionId={"1.1.2"}
                      nameFile={`form1Curriculum1_2Doc[${idx}].fileId`}
                      namepreviewUrl={`form1Curriculum1_2Doc[${idx}].previewUrl`}
                      namePurpose={`form1Curriculum1_2Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                    />
                  </Box>
                ))}
            </Box>

            {/* New Section for 1.1.3 */}
            <Box mt={4}>
              <Typography gutterBottom>
                {
                  "1.1.3 Does the curriculum have a provision for Field action projects?"
                }
              </Typography>
              <FormControl
                component="fieldset"
                error={Boolean(
                  errorForm1Curriculum1_3.touched &&
                    errorForm1Curriculum1_3.error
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
                  name={form1Curriculum1_3.name}
                  value={form1Curriculum1_3.value}
                />
                {errorForm1Curriculum1_3.touched &&
                  errorForm1Curriculum1_3.error && (
                    <FormHelperText>
                      {errorForm1Curriculum1_3.error}
                    </FormHelperText>
                  )}
              </FormControl>

              {values.form1Curriculum1_3?.toString() == "true" &&
                form1Curriculum1_3Doc.value.map((item, idx) => (
                  <Box key={idx}>
                    <Box sx={{ display: "flex", mt: 2 }}>
                      <Typography>{"Supporting Document"}</Typography>
                      <HelpTooltip
                        title={"Provide relevant supporting documents."}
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
                      QuestionId={"1.1.3"}
                      nameFile={`form1Curriculum1_3Doc[${idx}].fileId`}
                      namepreviewUrl={`form1Curriculum1_3Doc[${idx}].previewUrl`}
                      namePurpose={`form1Curriculum1_3Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                    />
                  </Box>
                ))}
            </Box>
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
                    {"1.2 Stakeholder Participation"}
                  </Typography>
                  <HelpTooltip
                    title={
                      "Only feedback concerned with curriculum design will be considered"
                    }
                  />
                </Box>
                <Typography gutterBottom>
                  {
                    "1.2.1 Inputs on curriculum design received from the following stakeholders were analyzed and incorporated into the curriculum during the last three years"
                  }
                </Typography>
                <FormControl component="fieldset">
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
                    name="form1Curriculum2"
                    value={form1Curriculum2.value}
                    options={[
                      "Students",
                      "Teachers",
                      "Employers / Industry",
                      "Alumni",
                      "Representatives of Society/Community",
                      "None of the above",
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
                {"1.3 Curriculum Flexibility"}
              </Typography>
              <HelpTooltip
                title={
                  "Sample evidence may be sought during verification for the claims made"
                }
              />
            </Box>
            <Typography gutterBottom>
              {
                "1.3.1 Curriculum flexibility is reflected through the following"
              }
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
                  "Choice Based Credit System (CBCS)",
                  "Multiple Entry and Multiple Exit (MEME)",
                  "Academic Bank of Credits",
                  "Major / Minor Options",
                  "Use of Bharatiya Bhashas in Learning and Teaching",
                  "Open Electives",
                  "None of the above",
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

      {/* 1.4 Practical and Industry Focus */}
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
                {"1.4 Practical and Industry Focus"}
              </Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  <Typography>
                    {
                      "1.4.1 Percentage of courses with emphasis on skill-based training, and/or field work during the last three years"
                    }
                  </Typography>
                  <Box>
                    <GlobalTemplateDownload
                      questionId={"1.4.1"}
                      attributeType={"autonomous"}
                    />
                  </Box>
                </Box>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form1Curriculum41.name}
                    value={form1Curriculum41.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {
                    "1.4.1.1 Number of courses with emphasis on skill-based training, and/or field work during the last three years"
                  }
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["1.4"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.4"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form1Curriculum42.name}
                    value={form1Curriculum42.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  <Typography>
                    {
                      "1.4.2 Percentage of programmes with projects / internships, (semester-long, summer, winter, etc.) credited into the curriculum during the latest completed academic year"
                    }
                  </Typography>
                  <Box>
                    <GlobalTemplateDownload
                      questionId={"1.4.2"}
                      attributeType={"autonomous"}
                    />
                  </Box>
                </Box>
                <FormControl>
                  <AutoFieldText
                    name={form1Curriculum43.name}
                    value={form1Curriculum43.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {
                    "1.4.2.1 Number of programmes with projects / internships, (semester-long, summer, winter, etc.) credited into the curriculum during the latest completed academic year."
                  }
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["1.4"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.4"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form1Curriculum44.name}
                    value={form1Curriculum44.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {
                    "1.4.2.2 Total number of programmes during the latest completed academic year."
                  }
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["1.4"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.4"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form1Curriculum45.name}
                    value={form1Curriculum45.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {
                    "1.4.3 Percentage of programmes with Community oriented action research Projects /community immersions credited into the curriculum during the latest completed academic year"
                  }
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form1Curriculum46.name}
                    value={form1Curriculum46.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {
                    "1.4.3.1 Number of programmes with Community oriented action research Projects /community immersions credited into the curriculum during the latest completed academic year"
                  }
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["1.4"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.4"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form1Curriculum47.name}
                    value={form1Curriculum47.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{"Supporting Document"}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "List of courses with a focus on practicals, industry, skill-based training, and/or field work certified by Head of the institutions.",
                          "List of Programme with focus on projects / internship, certified by the Head of the institutions",
                          "Approved minutes of BoS / Academic Council meeting highlighting the claims made",
                          "Copies of correspondence / MoUs may be sought during verification",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form1Curriculum4Doc.value.map((item, idx) => (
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
                        QuestionData?.["1.4"]?.review2?.reviewer2Decision ===
                          undefined ||
                        QuestionData?.["1.4"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"1.4"}
                      nameFile={`form1Curriculum4Doc[${idx}].fileId`}
                      namepreviewUrl={`form1Curriculum4Doc[${idx}].previewUrl`}
                      namePurpose={`form1Curriculum4Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                    />
                    {form1Curriculum4Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["1.4"]?.review2?.reviewer2Decision ===
                            undefined ||
                          QuestionData?.["1.4"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form1Curriculum4Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {idx === form1Curriculum4Doc.value.length - 1 &&
                      form1Curriculum4Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["1.4"]?.review2
                              ?.reviewer2Decision === undefined ||
                            QuestionData?.["1.4"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form1Curriculum4Doc", "1.4")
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

      {/* 1.5 Skill Orientation */}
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
              <Typography variant="h6">{"1.5 Skill Orientation"}</Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {
                    "1.5.1 Skill-oriented Courses as per NCrF and offered by the institution are aligned with"
                  }
                </Typography>
                <RadioWithSupportDoc
                  disabled={
                    disabled ||
                    QuestionData?.["1.5"]?.review2?.reviewer2Decision ===
                      undefined ||
                    QuestionData?.["1.5"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form1Curriculum5"
                  questionId="1.5"
                  labels={[
                    "NSQF only",
                    "NHEQF only",
                    "NSQF & NHEQF",
                    "None of the above",
                  ]}
                  helpText={
                    "Provide relevant documents for the selected option."
                  }
                />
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

      {/* 1.6 Indian Knowledge System */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="1.6"
          key={"1.6"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {"1.6 Indian Knowledge System"}
              </Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Only activities related to IKS to be claimed",
                      "Report should consists photographs, circulars, notifications, correspondence",
                    ].map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                }
              />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {
                    "1.6.1 The promotion of Indian Knowledge System (IKS) is done through"
                  }
                </Typography>
                <FormControl component="fieldset">
                  <MultiSelectCheckboxField
                    disabled={
                      disabled ||
                      QuestionData?.["1.6"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.6"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    QuestionId={"1.6"}
                    name="form1Curriculum6"
                    value={form1Curriculum6.value}
                    options={[
                      "Guest lectures on IKS",
                      "Workshops/seminars on IKS",
                      "Components of IKS in core curriculum",
                      "Certificate courses related to preserving local knowledge/skills",
                      "None of the above",
                    ]}
                  />
                </FormControl>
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

      {/* 1.7 Online and Blended Learning */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="1.7"
          key={"1.7"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {"1.7 Online and Blended Learning"}
                </Typography>
                <HelpTooltip
                  title={
                    "Random 5% sample (system generated) list of students enrolled and course completion certificates may be sought during verification"
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"1.7"}
                  attributeType={"autonomous"}
                />
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {
                    "1.7.1 Percentage of online courses offered through SWAYAM / SWAYAM Plus and other platforms recognized by the University, and credited into the curriculum during the last three years"
                  }
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form1Curriculum7.name}
                    value={form1Curriculum7.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {
                    "1.7.2 Number of online courses offered through SWAYAM / SWAYAM Plus and other platforms recognized by the University, and credited into the curriculum during the last three years"
                  }
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["1.7"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.7"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form1Curriculum71.name}
                    value={form1Curriculum71.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{"Supporting Document"}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "List of courses with a focus on creditization of Online and Blended Learning (without repeat count) certified by the competent authority",
                          "Approved Minutes of BoS / Academic Council or Senate meetings for creditization",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form1Curriculum7Doc.value.map((item, idx) => (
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
                        QuestionData?.["1.7"]?.review2?.reviewer2Decision ===
                          undefined ||
                        QuestionData?.["1.7"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"1.7"}
                      nameFile={`form1Curriculum7Doc[${idx}].fileId`}
                      namepreviewUrl={`form1Curriculum7Doc[${idx}].previewUrl`}
                      namePurpose={`form1Curriculum7Doc[${idx}].purpose`}
                      value={item.fileItem}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                    />
                    {form1Curriculum7Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["1.7"]?.review2?.reviewer2Decision ===
                            undefined ||
                          QuestionData?.["1.7"]?.review2?.reviewer2Decision !=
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
                            QuestionData?.["1.7"]?.review2
                              ?.reviewer2Decision === undefined ||
                            QuestionData?.["1.7"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form1Curriculum7Doc", "1.7")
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

      {/* 1.8 Curriculum Revision */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="1.8"
          key={"1.8"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {"1.8 Curriculum Revision"}
                </Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "Random 5% sample (system generated) will be asked",
                        "Renaming/minor changes in the course content not to be claimed",
                      ].map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"1.7"}
                  attributeType={"autonomous"}
                />
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {
                    "1.8.1 Percentage of courses introduced or revised vis-a-vis university prescribed curriculum across all programmes during the last three years "
                  }
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form1Curriculum8.name}
                    value={form1Curriculum8.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {
                    "1.8.1.1 Number of courses introduced or revised vis-a-vis university prescribed curriculum across all programmes during the last three years"
                  }
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["1.7"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.7"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form1Curriculum81.name}
                    value={form1Curriculum81.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {
                    "1.8.2 Percentage of courses introduced or revised with community focus across all programmes during the last three years"
                  }
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form1Curriculum82.name}
                    value={form1Curriculum82.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {
                    "1.8.2.1 Number of courses introduced or revised with community focus across all programmes during the last three years"
                  }
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["1.8"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.8"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form1Curriculum82_1.name}
                    value={form1Curriculum82_1.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{"Supporting Document"}</Typography>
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
                {form1Curriculum84.value.map((item, idx) => (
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
                        QuestionData?.["1.8"]?.review2?.reviewer2Decision ===
                          undefined ||
                        QuestionData?.["1.8"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"1.8"}
                      nameFile={`form1Curriculum84[${idx}].fileId`}
                      namepreviewUrl={`form1Curriculum84[${idx}].previewUrl`}
                      namePurpose={`form1Curriculum84[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                    />
                    {form1Curriculum84.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["1.8"]?.review2?.reviewer2Decision ===
                            undefined ||
                          QuestionData?.["1.8"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form1Curriculum84", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {idx === form1Curriculum84.value.length - 1 &&
                      form1Curriculum84.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["1.8"]?.review2
                              ?.reviewer2Decision === undefined ||
                            QuestionData?.["1.8"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() => handleAdd("form1Curriculum84", "1.8")}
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
    </Grid>
  );
};

export default CurriculumCEATC;
