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

const FacultyResourcesRIAFC = ({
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

  const [form2FacultyRatio, errorForm2FacultyRatio] =
    useField("form2FacultyRatio");
  const [
    form2FacultyTeachersWithDoctoralOrEquivalentPercentage,
    errorForm2FacultyTeachersWithDoctoralOrEquivalentPercentage,
  ] = useField("form2FacultyTeachersWithDoctoralOrEquivalentPercentage");
  const [
    form2FacultyTeachersWithDoctoralOrEquivalentCount,
    errorForm2FacultyTeachersWithDoctoralOrEquivalentCount,
  ] = useField("form2FacultyTeachersWithDoctoralOrEquivalentCount");

  // For array fields, you can still use useField to hook into the array as a whole
  const [
    form2FacultyQualityDoctoralDoc1,
    errorForm2FacultyQualityDoctoralDoc1,
  ] = useField("form2FacultyQualityDoctoralDoc1");
  const [
    form2FacultyAverageExperienceYears,
    errorForm2FacultyAverageExperienceYears,
  ] = useField("form2FacultyAverageExperienceYears");

  const [form2FacultyResearchExperience, errorForm2FacultyResearchExperience] =
    useField("form2FacultyResearchExperience");

  const [
    form2FacultyResearchExperienceDoc,
    errorForm2FacultyResearchExperienceDoc,
  ] = useField("form2FacultyResearchExperienceDoc");

  const [
    form2FacultyTotalFacultyTeachingExperienceYears,
    errorForm2FacultyTotalFacultyTeachingExperienceYears,
  ] = useField("form2FacultyTotalFacultyTeachingExperienceYears");
  const [
    form2FacultyQualityExperienceDoc2,
    errorForm2FacultyQualityExperienceDoc2,
  ] = useField("form2FacultyQualityExperienceDoc2");
  const [
    form2FacultyTeachersInDevelopmentProgramsPercentage,
    errorForm2FacultyTeachersInDevelopmentProgramsPercentage,
  ] = useField("form2FacultyTeachersInDevelopmentProgramsPercentage");
  const [
    form2FacultyTeachersInDevelopmentProgramsCount,
    errorForm2FacultyTeachersInDevelopmentProgramsCount,
  ] = useField("form2FacultyTeachersInDevelopmentProgramsCount");
  const [form2FacultyDevelopmentDoc, errorForm2FacultyDevelopmentDoc] =
    useField("form2FacultyDevelopmentDoc");
  const [
    form2FacultySponsoredForTrainingPercentage,
    errorForm2FacultySponsoredForTrainingPercentage,
  ] = useField("form2FacultySponsoredForTrainingPercentage");
  const [
    form2FacultySponsoredForTrainingCount,
    errorForm2FacultySponsoredForTrainingCount,
  ] = useField("form2FacultySponsoredForTrainingCount");
  const [
    form2FacultyDevelopmentTrainingDoc2,
    errorForm2FacultyDevelopmentTrainingDoc2,
  ] = useField("form2FacultyDevelopmentTrainingDoc2");

  const [form2FacultyResearchFocus, errorForm2FacultyResearchFocus] = useField(
    "form2FacultyResearchFocus"
  );

  const [form2FacultyResearchFocusDoc, errorForm2Form2FacultyResearchFocusDoc] =
    useField("form2FacultyResearchFocusDoc");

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
    getFacultyResources(InstId, API_VARIANT_TYPE?.RS_COLLEGE)
      .then((res) => {
        if (res) {
          setCountValue(3);
          setFieldValue(
            "form2FacultyTeachersWithDoctoralOrEquivalentCount",
            res?.facultyQualityDoctoralDto
              ?.teachersWithDoctoralOrEquivalentCount
          );
          setFieldValue(
            "form2FacultyQualityDoctoralDoc1",
            res?.facultyQualityDoctoralDto?.supportingDocuments?.length > 0 &&
              res?.facultyQualityDoctoralDto?.supportingDocuments != null
              ? res?.facultyQualityDoctoralDto?.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    optionId: "",
                    questionId: "2.2.1.1",
                    previewUrl: "",
                  },
                ]
          );

          setFieldValue(
            "form2FacultyTotalFacultyTeachingExperienceYears",
            res?.facultyQualityExperienceDto
              ?.totalFacultyTeachingExperienceYears
          );
          setFieldValue(
            "form2FacultyQualityExperienceDoc2",

            res?.facultyQualityExperienceDto?.supportingDocuments?.length > 0 &&
              res?.facultyQualityExperienceDto?.supportingDocuments != null
              ? res?.facultyQualityExperienceDto?.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    optionId: "",
                    questionId: "2.2.2.1",
                    previewUrl: "",
                  },
                ]
          );

          setFieldValue(
            "form2FacultyTeachersInDevelopmentProgramsCount",
            res?.facultyDevelopmentDto?.teachersInDevelopmentProgramsCount || 0
          );
          setFieldValue(
            "form2FacultyDevelopmentDoc",

            res?.facultyDevelopmentDto?.supportingDocuments?.length > 0 &&
              res?.facultyDevelopmentDto?.supportingDocuments != null
              ? res?.facultyDevelopmentDto?.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    optionId: "",
                    questionId: "2.2.2.1",
                    previewUrl: "",
                  },
                ]
          );
          setFieldValue(
            "form2FacultySponsoredForTrainingCount",
            res?.facultyDevelopmentTrainingDto
              ?.facultySponsoredForTrainingCount || 0
          );
          setFieldValue(
            "form2FacultyDevelopmentTrainingDoc2",

            res?.facultyDevelopmentTrainingDto?.supportingDocuments?.length >
              0 &&
              res?.facultyDevelopmentTrainingDto?.supportingDocuments != null
              ? res?.facultyDevelopmentTrainingDto?.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    optionId: "",
                    questionId: "2.3.2.1",
                    previewUrl: "",
                  },
                ]
          );

          setFieldValue(
            "form2FacultyResearchFocus",
            res?.facultyDevelopmentResearchFocusDto
              ?.teachersInResearchDevelopmentProgramsCount || 0
          );
          setFieldValue(
            "form2FacultyResearchFocusDoc",

            res?.facultyDevelopmentResearchFocusDto?.supportingDocuments
              ?.length > 0 &&
              res?.facultyDevelopmentResearchFocusDto?.supportingDocuments !=
                null
              ? res?.facultyDevelopmentResearchFocusDto?.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    optionId: "",
                    questionId: "2.3.3.1",
                    previewUrl: "",
                  },
                ]
          );

          setFieldValue(
            "form2FacultyResearchExperience",
            res?.facultyQualityResearchExperienceDto
              ?.noOfResearchExperienceTeachers || 0
          );

          setFieldValue(
            "form2FacultyResearchExperienceDoc",
            res?.facultyQualityResearchExperienceDto?.supportingDocuments
              ?.length > 0 &&
              res?.facultyQualityResearchExperienceDto?.supportingDocuments !==
                null
              ? res?.facultyQualityResearchExperienceDto?.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    optionId: "",
                    questionId: "2.2.3.1 ",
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
      {/* 2.1 Outcome-based curriculum */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="2.1"
          key={"2.1"}
          ref={Ref}
        >
          <CardContent>
            <Typography variant="h6">
              {t("2.1 Catering to Student Diversity")}
            </Typography>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("2.1.1 Faculty-Student Ratio (Auto Calculated)")}
              </Typography>
            </Box>

            <FormControl component="fieldset">
              <AutoFieldText
                name={form2FacultyRatio.name}
                value={form2FacultyRatio.value}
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
              <Typography variant="h6">2.2 Faculty Quality</Typography>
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
                      <li key={index}>{item}</li>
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
                        t(
                          "“Without repeat count” means one full-time teacher to be counted only once during the last three years"
                        ),
                        t(
                          "Previous experience of the teachers may be considered"
                        ),
                        t(
                          "Honorary Doctorate Degrees are not to be included/considered"
                        ),
                        t(
                          "Provisional Degree Certificate may be considered wherever Degree Certificate has not been not awarded"
                        ),
                        t(
                          "Certified list of teachers with their total industrial/ corporate/ professional/ research experience attested by the competent authority"
                        ),
                      ].map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"2.2"}
                  attributeType={"affiliated"}
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "2.2.1 Percentage of teachers with doctoral degree and other eligibilities "
                  )}
                </Typography>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "Percentage of full-time teachers with Ph.D./D.M/M.Ch./D.N.B Superspeciality/ LL.D/ D.Sc./ D.Litt./NET/SET during the last three years"
                  )}
                </Typography>

                <FormControl component="fieldset">
                  <AutoFieldText
                    name={
                      form2FacultyTeachersWithDoctoralOrEquivalentPercentage.name
                    }
                    value={
                      form2FacultyTeachersWithDoctoralOrEquivalentPercentage.value
                    }
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "2.2.1.1 Number of full-time teachers with Ph.D./D.M/M.Ch./D.N.B Superspeciality/ LL.D/ D.Sc./ D.Litt./NET/SET during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={
                      form2FacultyTeachersWithDoctoralOrEquivalentCount.name
                    }
                    value={
                      form2FacultyTeachersWithDoctoralOrEquivalentCount.value
                    }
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
                          t(
                            "List of teachers with qualifications and their total experience, certified by the competent authority"
                          ),
                          t(
                            "Random 5% sample (system generated) copies of doctoral degree and similar qualifications, certificates of faculty members may be sought during verification"
                          ),
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form2FacultyQualityDoctoralDoc1.value?.map((item, idx) => (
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
                      nameFile={`form2FacultyQualityDoctoralDoc1[${idx}].fileId`}
                      namepreviewUrl={`form2FacultyQualityDoctoralDoc1[${idx}].previewUrl`}
                      namePurpose={`form2FacultyQualityDoctoralDoc1[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                    />

                    {/* 2. Always show a remove button for every item */}
                    {form2FacultyQualityDoctoralDoc1.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() =>
                          handleRemove("form2FacultyQualityDoctoralDoc1", idx)
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === form2FacultyQualityDoctoralDoc1.value.length - 1 &&
                      form2FacultyQualityDoctoralDoc1.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd(
                              "form2FacultyQualityDoctoralDoc1",
                              "2.2.1.1"
                            )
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
                {/* <Typography sx={{ mb: 1 }}>
                  {t("2.2.2 Average Experience")}
                </Typography> */}
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "2.2.2 Average teaching experience of all the full-time teachers including their previous experience (Data to be provided only for the latest completed academic year, in number of years)"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form2FacultyAverageExperienceYears.name}
                    value={form2FacultyAverageExperienceYears.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "2.2.2.1 Total teaching experience of all the full-time teachers including their previous experience for the latest completed academic year"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form2FacultyTotalFacultyTeachingExperienceYears.name}
                    value={
                      form2FacultyTotalFacultyTeachingExperienceYears.value
                    }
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
                          t(
                            "List of teachers with qualifications and their total experience, certified by the competent authority"
                          ),
                          t(
                            "Random 5% sample (system generated) copies of doctoral degree and similar qualifications, certificates of faculty members may be sought during verification"
                          ),
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form2FacultyQualityExperienceDoc2.value?.map((item, idx) => (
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
                      nameFile={`form2FacultyQualityExperienceDoc2[${idx}].fileId`}
                      namepreviewUrl={`form2FacultyQualityExperienceDoc2[${idx}].previewUrl`}
                      namePurpose={`form2FacultyQualityExperienceDoc2[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                    />

                    {/* 2. Always show a remove button for every item */}
                    {form2FacultyQualityExperienceDoc2.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() =>
                          handleRemove("form2FacultyQualityExperienceDoc2", idx)
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx ===
                      form2FacultyQualityExperienceDoc2.value.length - 1 &&
                      form2FacultyQualityExperienceDoc2.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd(
                              "form2FacultyQualityExperienceDoc2",
                              "2.2.2.1"
                            )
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

              {/* {2.2.3} New */}
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "2.2.3 Percentage of teachers having Industry/Research Experience during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form2FacultyAverageExperienceYears.name}
                    value={form2FacultyAverageExperienceYears.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "2.2.3.1 Number of full-time teachers having Industry/Research Experience during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form2FacultyResearchExperience.name}
                    value={form2FacultyResearchExperience.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
              {form2FacultyResearchExperienceDoc.value?.map((item, idx) => (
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
                    nameFile={`form2FacultyResearchExperienceDoc[${idx}].fileId`}
                    namepreviewUrl={`form2FacultyResearchExperienceDoc[${idx}].previewUrl`}
                    namePurpose={`form2FacultyResearchExperienceDoc[${idx}].purpose`}
                    value={item.fileId}
                    acceptedFileTypes=".pdf,.xls,.xlsx"
                    maxFileSizeMB={10}
                    title="Choose a file"
                    placeholder="upload supporting document"
                  />

                  {/* 2. Always show a remove button for every item */}
                  {form2FacultyResearchExperienceDoc.value.length > 1 && (
                    <IconButton
                      disabled={
                        disabled ||
                        QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      size="small"
                      onClick={() =>
                        handleRemove("form2FacultyResearchExperienceDoc", idx)
                      }
                      sx={{ ml: 1, color: "error.main" }}
                      aria-label="Remove this document"
                    >
                      <DeleteOutlineOutlinedIcon fontSize="small" />
                    </IconButton>
                  )}

                  {/* 3. Only show the Add button on the last item up to a max of 5 */}
                  {idx === form2FacultyResearchExperienceDoc.value.length - 1 &&
                    form2FacultyResearchExperienceDoc.value.length < 5 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["2.2"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() =>
                          handleAdd(
                            "form2FacultyResearchExperienceDoc",
                            "2.2.3.1"
                          )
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

      {/* 2.2 Faculty Quality */}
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
              <Typography variant="h6">2.3 Faculty Development</Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Random 5% sample (system generated) e-copies of certificate for completing training programme etc. may be sought during verification",
                      "One teacher attending more than one professional development programme / industrial training in a year to be counted as one only",
                    ].map((item, index) => (
                      <li key={index}>{item}</li>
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
                        t(
                          "Random 5% sample (system generated) e-copies of certificate for completing training programme etc. may be sought during verification"
                        ),
                        t(
                          "One teacher attending more than one professional development programme / industrial training in a year to be counted as one only"
                        ),
                      ].map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"2.3"}
                  attributeType={"affiliated"}
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "2.3.1 Percentage of faculty who attended orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programmes organized by MMTTC, AICTE, UGC,ARPIT and similar organisations), faculty sponsored for industrial training, social sector projects, fellowships, etc. during the last three years."
                  )}
                </Typography>

                <FormControl component="fieldset">
                  <AutoFieldText
                    name={
                      form2FacultyTeachersInDevelopmentProgramsPercentage.name
                    }
                    value={
                      form2FacultyTeachersInDevelopmentProgramsPercentage.value
                    }
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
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
                    name={form2FacultyTeachersInDevelopmentProgramsCount.name}
                    value={form2FacultyTeachersInDevelopmentProgramsCount.value}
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
                          t(
                            "List of faculty members who have attended Orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programme such as MMTTC, AICTE, UGC, ARPIT and similar courses of minimum three days offline/online) certified by the competent authority"
                          ),
                          t(
                            "List of faculty members sponsored along with the letter of sponsorship for industrial training, social sector projects, fellowships etc. certified by the competent authority"
                          ),
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form2FacultyDevelopmentDoc.value?.map((item, idx) => (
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
                      nameFile={`form2FacultyDevelopmentDoc[${idx}].fileId`}
                      namepreviewUrl={`form2FacultyDevelopmentDoc[${idx}].previewUrl`}
                      namePurpose={`form2FacultyDevelopmentDoc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                    />

                    {/* 2. Always show a remove button for every item */}
                    {form2FacultyDevelopmentDoc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() =>
                          handleRemove("form2FacultyDevelopmentDoc", idx)
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === form2FacultyDevelopmentDoc.value.length - 1 &&
                      form2FacultyDevelopmentDoc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form2FacultyDevelopmentDoc", "2.3.1.1")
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
                    "2.3.2 Percentage of faculty sponsored for industrial training, social sector projects, fellowships, etc. during the last three years)"
                  )}
                </Typography>

                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form2FacultySponsoredForTrainingPercentage.name}
                    value={form2FacultySponsoredForTrainingPercentage.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "2.3.2.1 Number of faculty members sponsored for industrial training, social sector projects,fellowship, etc. during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form2FacultySponsoredForTrainingCount.name}
                    value={form2FacultySponsoredForTrainingCount.value}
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
                          t(
                            "List of faculty members who have attended Orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programme such as MMTTC, AICTE, UGC, ARPIT and similar courses of minimum three days offline/online) certified by the competent authority"
                          ),
                          t(
                            "List of faculty members sponsored along with the letter of sponsorship for industrial training, social sector projects, fellowships etc. certified by the competent authority"
                          ),
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form2FacultyDevelopmentTrainingDoc2.value?.map((item, idx) => (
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
                      nameFile={`form2FacultyDevelopmentTrainingDoc2[${idx}].fileId`}
                      namepreviewUrl={`form2FacultyDevelopmentTrainingDoc2[${idx}].previewUrl`}
                      namePurpose={`form2FacultyDevelopmentTrainingDoc2[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                    />

                    {/* 2. Always show a remove button for every item */}
                    {form2FacultyDevelopmentTrainingDoc2.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() =>
                          handleRemove(
                            "form2FacultyDevelopmentTrainingDoc2",
                            idx
                          )
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx ===
                      form2FacultyDevelopmentTrainingDoc2.value.length - 1 &&
                      form2FacultyDevelopmentTrainingDoc2.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd(
                              "form2FacultyDevelopmentTrainingDoc2",
                              "2.3.2.1"
                            )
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

              {/* {2.3.3} New */}
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "2.3.3 Percentage of faculty who attended programs with research focus during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form2FacultyAverageExperienceYears.name}
                    value={form2FacultyAverageExperienceYears.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "2.3.3.1 Number of full-time teachers who attended programs with research focus during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form2FacultyResearchFocus.name}
                    value={form2FacultyResearchFocus.value}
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
                          t(
                            "List of faculty members who have attended Orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programme such as MMTTC, AICTE, UGC, ARPIT and similar courses of minimum three days offline/online) certified by the competent authority"
                          ),
                          t(
                            "List of faculty members sponsored along with the letter of sponsorship for industrial training, social sector projects, fellowships etc. certified by the competent authority"
                          ),
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form2FacultyResearchFocusDoc.value?.map((item, idx) => (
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
                      nameFile={`form2FacultyResearchFocusDoc[${idx}].fileId`}
                      namepreviewUrl={`form2FacultyResearchFocusDoc[${idx}].previewUrl`}
                      namePurpose={`form2FacultyResearchFocusDoc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                    />

                    {/* 2. Always show a remove button for every item */}
                    {form2FacultyResearchFocusDoc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() =>
                          handleRemove("form2FacultyResearchFocusDoc", idx)
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === form2FacultyResearchFocusDoc.value.length - 1 &&
                      form2FacultyResearchFocusDoc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["2.3"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form2FacultyResearchFocusDoc", "2.3.3")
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

export default FacultyResourcesRIAFC;
