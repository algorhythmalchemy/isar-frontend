import React, { useEffect } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import FormControl from "@mui/material/FormControl";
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
import SupportingDocument from "@/components/InputFields/SuportingDocument";

import { getFacultyResources } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const FacultyResourcesMLTATC = ({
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

  const { values, setFieldValue } = useFormikContext();

  const [form2Faculty1, errorForm2Faculty1] = useField("form2Faculty1");
  const [form2Faculty2, errorForm2Faculty2] = useField("form2Faculty2");
  const [form2Faculty3, errorForm2Faculty3] = useField("form2Faculty3");
  const [form2Faculty4Doc, errorForm2Faculty4Doc] =
    useField("form2Faculty4Doc");
  const [form2Faculty5, errorForm2Faculty5] = useField("form2Faculty5");
  const [form2Faculty66, errorForm2Faculty66] = useField("form2Faculty66");

  const [form2Faculty6, errorForm2Faculty6] = useField("form2Faculty6");
  const [form2Faculty7Doc, errorForm2Faculty7Doc] =
    useField("form2Faculty7Doc");
  const [form2Faculty61, errorForm2Faculty61] = useField("form2Faculty6");

  const [form2Faculty72Doc, errorForm2Faculty72Doc] =
    useField("form2Faculty72Doc");
  const [form2Faculty62, errorForm2Faculty62] = useField("form2Faculty62");

  const [form2Faculty71Doc, errorForm2Faculty71Doc] =
    useField("form2Faculty7Doc");
  const [form2Faculty8, errorForm2Faculty8] = useField("form2Faculty8");
  const [form2Faculty81, errorForm2Faculty81] = useField("form2Faculty81");

  const [form2Faculty9, errorForm2Faculty9] = useField("form2Faculty9");
  const [form2Faculty10Doc, errorForm2Faculty10Doc] =
    useField("form2Faculty10Doc");

  const [form2Faculty91, errorForm2Faculty91] = useField("form2Faculty91");
  const [form2Faculty11Doc, errorForm2Faculty11Doc] =
    useField("form2Faculty10Doc");
  // const [form2Faculty11, errorForm2Faculty11] = useField("form2Faculty11");
  const [form2Faculty12, errorForm2Faculty12] = useField("form2Faculty12");
  const [form2Faculty13Doc, errorForm2Faculty13Doc] =
    useField("form2Faculty13Doc");

  const handleAdd = (fieldName, questionId) => {
    const currentData = values[fieldName] || [];
    const updatedData = [
      ...currentData,
      { purpose: "", fileId: "", questionId: questionId },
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
      fetchFacultyResources();
    }
  }, [InstId, FieldId]);

  const fetchFacultyResources = () => {
    getFacultyResources(InstId, API_VARIANT_TYPE?.MLT_AUTO_COLLEGE)
      .then((res) => {
        setCountValue(3);

        if (res) {
          // 2.1 Faculty-Student Ratio
          // setFieldValue("form2Faculty1", res?.facultyStudentRatio || "");

          // 2.2 Faculty Quality
          // 2.2.1 Percentage of teachers with doctoral degrees
          // setFieldValue(
          //   "form2Faculty2",
          //   res?.facultyQualityDoctoralDto
          //     ?.teachersWithDoctoralOrEquivalentPercentage || ""
          // );
          setFieldValue(
            "form2Faculty3",
            res?.facultyQualityDoctoralDto
              ?.teachersWithDoctoralOrEquivalentCount || ""
          );
          setFieldValue(
            "form2Faculty4Doc",
            res?.facultyQualityDoctoralDto?.supportingDocuments?.length > 0
              ? res.facultyQualityDoctoralDto.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    questionId: "2.2.1.1",
                    previewUrl: "",
                  },
                ]
          );

          // 2.2.2 Average Experience
          // setFieldValue(
          //   "form2Faculty5",
          //   res?.facultyQualityExperienceDto?.averageExperienceYears || ""
          // );
          setFieldValue(
            "form2Faculty6",
            res?.facultyQualityExperienceDto
              ?.totalFacultyTeachingExperienceYears || ""
          );
          setFieldValue(
            "form2Faculty7Doc",
            res?.facultyQualityExperienceDto?.supportingDocuments?.length > 0
              ? res.facultyQualityExperienceDto.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    questionId: "2.2.2.1",
                    previewUrl: "",
                  },
                ]
          );

          setFieldValue(
            "form2Faculty61",
            res?.facultyQualityExperienceDto
              ?.totalFacultyTeachingExperienceYears || ""
          );

          setFieldValue(
            "form2Faculty62",
            res?.facultyQualityMultidisciplinaryDto
              ?.teachersInMoreThanOneDisciplineCount || ""
          );
          setFieldValue(
            "form2Faculty71Doc",
            res?.facultyQualityExperienceDto?.supportingDocuments?.length > 0
              ? res.facultyQualityExperienceDto.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    questionId: "2.2.3.1",
                    previewUrl: "",
                  },
                ]
          );

          setFieldValue(
            "form2Faculty72Doc",
            res?.facultyQualityExperienceDto?.supportingDocuments?.length > 0
              ? res.facultyQualityExperienceDto.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    questionId: "2.2.3",
                    previewUrl: "",
                  },
                ]
          );

          // 2.3 Faculty Development
          // 2.3.1 Teachers in development programs
          // setFieldValue(
          //   "form2Faculty8",
          //   res?.facultyDevelopmentDto
          //     ?.teachersInDevelopmentProgramsPercentage || ""
          // );
          setFieldValue(
            "form2Faculty9",
            res?.facultyDevelopmentDto?.teachersInDevelopmentProgramsCount || ""
          );
          setFieldValue(
            "form2Faculty10Doc",
            res?.facultyDevelopmentDto?.supportingDocuments?.length > 0
              ? res.facultyDevelopmentDto.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    questionId: "2.3.1.1",
                    previewUrl: "",
                  },
                ]
          );

          setFieldValue(
            "form2Faculty91",
            res?.facultyDevelopmentMultidisciplinaryDto
              ?.facultyAttendedMultiDisciplineAreaCount || ""
          );
          setFieldValue(
            "form2Faculty11Doc",
            res?.facultyDevelopmentMultidisciplinaryDto?.supportingDocuments
              ?.length > 0
              ? res.facultyDevelopmentMultidisciplinaryDto.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    questionId: "2.3.3",
                    previewUrl: "",
                  },
                ]
          );

          // 2.3.2 Faculty Sponsored for Training
          // setFieldValue(
          //   "form2Faculty11",
          //   res?.facultyDevelopmentTrainingDto
          //     ?.facultySponsoredForTrainingPercentage || ""
          // );
          setFieldValue(
            "form2Faculty12",
            res?.facultyDevelopmentTrainingDto
              ?.facultySponsoredForTrainingCount || ""
          );
          setFieldValue(
            "form2Faculty13Doc",
            res?.facultyDevelopmentTrainingDto?.supportingDocuments?.length > 0
              ? res.facultyDevelopmentTrainingDto.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    questionId: "2.3.2.1",
                    previewUrl: "",
                  },
                ]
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
      {/* 2.1 Faculty Student Ratio */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="2.1"
          key={"2.1"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("2.1 Catering to Student Diversity")}
              </Typography>
              {/* <HelpTooltip title="Year of graduation of latest Batch" /> */}
            </Box>
            <Typography variant="h6">
              {t("2.1.1 Faculty-Student Ratio (Auto Calculated)")}
            </Typography>
            <FormControl component="fieldset">
              <AutoFieldText
                name={form2Faculty1.name}
                value={form2Faculty1.value}
                label={""}
              />
            </FormControl>
          </CardContent>
        </Card>
      </Grid>

      {/* 2.2 Faculty Quality */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="2.2"
          key={"2.2"}
          ref={Ref}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">{t("2.2 Faculty Quality")}</Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "“Without repeat count” means one full-time teacher to be counted only once during the last three years",
                      "Previous experience of the teachers may be considered",
                      "Honorary Doctorate Degrees are not to be included/considered",
                      "Provisional Degree Certificate may be considered wherever Degree Certificate has not been not awarded",
                      "Certified list of teachers with their total industrial/ corporate/ professional/ research experience attested by the competent authority",
                    ].map((item, index) => (
                      <li key={index}>{t(item)}</li>
                    ))}
                  </ul>
                }
              />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">{t("2.2 Faculty Quality")}</Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "“Without repeat count” means one full-time teacher to be counted only once during the last three years",
                        "Previous experience of the teachers may be considered",
                        "Honorary Doctorate Degrees are not to be included/considered",
                        "Provisional Degree Certificate may be considered wherever Degree Certificate has not been not awarded",
                        "Certified list of teachers with their total industrial/ corporate/ professional/ research experience attested by the competent authority",
                      ].map((item, index) => (
                        <li key={index}>{t(item)}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"2.2"}
                  attributeType={"autonomous"}
                />
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                {/* <Typography gutterBottom>
                  {t(
                    "2.2.1 Percentage of teachers with doctoral degree and other eligibilities"
                  )}
                </Typography> */}
                <Typography gutterBottom>
                  {t(
                    "2.2.1 Percentage of full-time teachers with NET/SET/Ph.D./D.M/M.Ch./D.N.B Superspeciality/LL.D/D.Sc./D.Litt. during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form2Faculty2.name}
                    value={form2Faculty2.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "2.2.1.1 Number of full-time teachers with NET/SET/Ph.D./D.M/M.Ch./D.N.B Superspeciality /LL.D/D.Sc./D.Litt. during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form2Faculty3.name}
                    value={form2Faculty3.value}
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
                          "List of teachers with qualifications and their total experience, certified by the competent authority",
                          "Random 5% sample (system generated) copies of doctoral degree and similar qualifications, certificates of faculty members may be sought during verification",
                        ].map((item, index) => (
                          <li key={index}>{t(item)}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form2Faculty4Doc.value?.map((item, idx) => (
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
                        QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      nameFile={`form2Faculty4Doc[${idx}].fileId`}
                      namepreviewUrl={`form2Faculty4Doc[${idx}].previewUrl`}
                      namePurpose={`form2Faculty4Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={2}
                      title="Choose a file"
                      placeholder="Choose a file"
                    />
                    {/* 2. Always show a remove button for every item */}
                    {form2Faculty4Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form2Faculty4Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === form2Faculty4Doc.value.length - 1 &&
                      form2Faculty4Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form2Faculty4Doc", "2.2.1.2")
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
                {/* <Typography gutterBottom>
                  {t("2.2.2 Average Experience")}
                </Typography> */}
                <Typography gutterBottom>
                  {t(
                    "2.2.2 Average teaching experience of all the full-time teachers including their previous experience (Data to be provided only for the latest completed academic year, in number of years)"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form2Faculty5.name}
                    value={form2Faculty5.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "2.2.2.1 Total teaching experience of all the full-time teachers including their previous experience (for the latest completed academic year)"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form2Faculty6.name}
                    value={form2Faculty6.value}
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
                          "List of teachers with qualifications and their total experience, certified by the competent authority",
                          "Random 5% sample (system generated) copies of doctoral degree and similar qualifications, certificates of faculty members may be sought during verification",
                        ].map((item, index) => (
                          <li key={index}>{t(item)}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form2Faculty7Doc.value?.map((item, idx) => (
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
                        QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      nameFile={`form2Faculty7Doc[${idx}].fileId`}
                      namepreviewUrl={`form2Faculty7Doc[${idx}].previewUrl`}
                      namePurpose={`form2Faculty7Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                    />
                    {/* 2. Always show a remove button for every item */}
                    {form2Faculty7Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form2Faculty7Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === form2Faculty7Doc.value.length - 1 &&
                      form2Faculty7Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form2Faculty7Doc", "2.2.2.2")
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
                <Typography gutterBottom>
                  {t(
                    "2.2.3 Percentage of teachers involved in teaching more than one discipline "
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form2Faculty66.name}
                    value={form2Faculty66.value}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "2.2.3.1  Number of teachers involved in teaching more than one discipline"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form2Faculty62.name}
                    value={form2Faculty62.value}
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
                          "List of teachers with qualifications and their total experience, certified by the competent authority",
                          "Random 5% sample (system generated) copies of doctoral degree and similar qualifications, certificates of faculty members may be sought during verification",
                        ].map((item, index) => (
                          <li key={index}>{t(item)}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form2Faculty71Doc.value?.map((item, idx) => (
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
                        QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      nameFile={`form2Faculty71Doc[${idx}].fileId`}
                      namepreviewUrl={`form2Faculty71Doc[${idx}].previewUrl`}
                      namePurpose={`form2Faculty71Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                    />
                    {/* 2. Always show a remove button for every item */}
                    {form2Faculty71Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form2Faculty71Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === form2Faculty71Doc.value.length - 1 &&
                      form2Faculty71Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form2Faculty71Doc", "2.2.3.1")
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
            {QuestionData?.["2.2"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`2.questions[2.2]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["2.2"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="2"
                  questionId="2.2"
                />
              )}

            {QuestionData?.["2.2"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["2.2"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["2.2"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 2.2 Faculty Development */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="2.3"
          key={"2.3"}
          ref={Ref}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("2.3 Faculty Development")}
              </Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Random 5% sample (system generated) e-copies of certificate for completing training programme etc. may be sought during verification",
                      "One teacher attending more than one professional development programme / industrial training in a year to be counted as one only",
                    ].map((item, index) => (
                      <li key={index}>{t(item)}</li>
                    ))}
                  </ul>
                }
              />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t("2.3 Faculty Development")}
                </Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "Random 5% sample (system generated) e-copies of certificate for completing training programme etc. may be sought during verification",
                        "One teacher attending more than one professional development programme / industrial training in a year to be counted as one only",
                      ].map((item, index) => (
                        <li key={index}>{t(item)}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"2.3"}
                  attributeType={"autonomous"}
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "2.3.1 Percentage of faculty who attended orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programmes organized by MMTTC, AICTE, UGC, ARPIT and similar organisations), faculty sponsored for industrial training, social sector projects, fellowships, etc. during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form2Faculty8.name}
                    value={form2Faculty8.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "2.3.1.1 Number of full-time teachers who attended orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programmes organized by MMTTC, AICTE, UGC, ARPIT and similar organisations), during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form2Faculty9.name}
                    value={form2Faculty9.value}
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
                          "List of faculty members who have attended Orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programme such as MMTTC, AICTE, UGC, ARPIT and similar courses of minimum three days offline/online) certified by the competent authority",
                          "List of faculty members sponsored along with the letter of sponsorship for industrial training, social sector projects, fellowships etc. certified by the competent authority",
                        ].map((item, index) => (
                          <li key={index}>{t(item)}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form2Faculty10Doc.value?.map((item, idx) => (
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
                        QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      nameFile={`form2Faculty10Doc[${idx}].fileId`}
                      namepreviewUrl={`form2Faculty10Doc[${idx}].previewUrl`}
                      namePurpose={`form2Faculty10Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                    />
                    {/* 2. Always show a remove button for every item */}
                    {form2Faculty10Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form2Faculty10Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === form2Faculty10Doc.value.length - 1 &&
                      form2Faculty10Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form2Faculty10Doc", "2.3.1.1")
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

              {/* <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "2.3.2 Percentage of faculty sponsored for industrial training, social sector projects, fellowships, etc. during the last three years)"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form2Faculty11.name}
                    value={form2Faculty11.value}
                  />
                </FormControl>
              </Grid> */}

              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "2.3.1.2 Number of faculty members sponsored for industrial training, social sector projects, fellowships, etc. during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form2Faculty12.name}
                    value={form2Faculty12.value}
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
                          "List of faculty members who have attended Orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programme such as MMTTC, AICTE, UGC, ARPIT and similar courses of minimum three days offline/online) certified by the competent authority",
                          "List of faculty members sponsored along with the letter of sponsorship for industrial training, social sector projects, fellowships etc. certified by the competent authority",
                        ].map((item, index) => (
                          <li key={index}>{t(item)}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form2Faculty13Doc.value?.map((item, idx) => (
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
                        QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      nameFile={`form2Faculty13Doc[${idx}].fileId`}
                      namepreviewUrl={`form2Faculty13Doc[${idx}].previewUrl`}
                      namePurpose={`form2Faculty13Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                    />
                    {form2Faculty13Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form2Faculty13Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {idx === form2Faculty13Doc.value.length - 1 &&
                      form2Faculty13Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form2Faculty13Doc", "2.3.2.1")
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
                <Typography gutterBottom>
                  {t(
                    "2.3.3 Percentage of faculty members sponsored to attend FDPs related to multi-disciplinarity focus areas"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form2Faculty81.name}
                    value={form2Faculty81.value}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t("2.3.2.1 Number of faculty members sponsored ?")}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form2Faculty91.name}
                    value={form2Faculty91.value}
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
                          "List of faculty members who have attended Orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programme such as MMTTC, AICTE, UGC, ARPIT and similar courses of minimum three days offline/online) certified by the competent authority",
                          "List of faculty members sponsored along with the letter of sponsorship for industrial training, social sector projects, fellowships etc. certified by the competent authority",
                        ].map((item, index) => (
                          <li key={index}>{t(item)}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form2Faculty11Doc.value?.map((item, idx) => (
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
                        QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      nameFile={`form2Faculty11Doc[${idx}].fileId`}
                      namepreviewUrl={`form2Faculty11Doc[${idx}].previewUrl`}
                      namePurpose={`form2Faculty11Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                    />
                    {/* 2. Always show a remove button for every item */}
                    {form2Faculty11Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form2Faculty11Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === form2Faculty11Doc.value.length - 1 &&
                      form2Faculty11Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form2Faculty11Doc", "2.3.3")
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
            {QuestionData?.["2.3"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`2.questions[2.3]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["2.3"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="2"
                  questionId="2.3"
                />
              )}

            {QuestionData?.["2.3"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["2.3"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["2.3"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default FacultyResourcesMLTATC;
