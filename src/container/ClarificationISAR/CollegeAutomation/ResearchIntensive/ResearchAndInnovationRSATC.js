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

import FinancialYearField from "@/components/InputFields/FincialYearField";
import GlobalTemplateDownload from "@/components/GlobalTemplateDownload/GlobalTemplateDownload";
import HelpTooltip from "@/components/InputFields/HelpTool";
import InputTextField from "@/components/InputFields/InputTextField";
import SupportingDocument from "@/components/InputFields/SuportingDocument";

import { getResearchInnovationOutcomes } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const ResearchAndInnovationRSATC = ({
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

  // const [form9External1, errorForm9External1] = useField("form9External1");
  const [form9External12, errorForm9External12] = useField("form9External12");
  // const [form9External13, errorForm9External13] = useField("form9External13");
  const [form9External14, errorForm9External14] = useField("form9External14");
  const [form9External24, errorForm9External24] = useField("form9External24");

  const [form9External34, errorForm9External34] = useField("form9External34");
  const [form9External44, errorForm9External44] = useField("form9External44");
  const [form9External45, errorForm9External45] = useField("form9External45");
  const [form9External45Doc, errorForm9External45Doc] =
    useField("form9External45Doc");

  const [form9External1Doc, errorForm9External1Doc] =
    useField("form9External1Doc");

  const [form9External2, errorForm9External2] = useField("form9External2");
  const [form9External21, errorForm9External21] = useField("form9External21");
  const [form9External2Doc, errorForm9External2Doc] =
    useField("form9External2Doc");

  const [form9External3, errorForm9External3] = useField("form9External3");
  const [form9External31, errorForm9External31] = useField("form9External31");

  // const [form9External7, errorForm9External7] = useField("form9External7");
  const [form9External71, errorForm9External71] = useField("form9External71");
  // const [form9External72, errorForm9External72] = useField("form9External72");
  const [form9External73, errorForm9External73] = useField("form9External73");
  // const [form9External74, errorForm9External74] = useField("form9External74");
  const [form9External75, errorForm9External75] = useField("form9External75");
  // const [form9External76, errorForm9External76] = useField("form9External76");
  const [form9External77, errorForm9External77] = useField("form9External77");
  const [form9External7Doc, errorForm9External7Doc] =
    useField("form9External7Doc");
  const [form9External61, errorForm9External61] = useField("form9External61");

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
      fetchResearchAndInnovation();
    }
  }, [InstId, FieldId]);

  const fetchResearchAndInnovation = () => {
    getResearchInnovationOutcomes(InstId, API_VARIANT_TYPE?.RS_AUTO_COLLEGE)
      .then((res) => {
        if (res) {
          setCountValue(4);

          setFieldValue("form9External12", [
            res?.externalResearchGrants?.projectsCount,
          ]);

          setFieldValue("form9External14", [
            res?.externalResearchGrants?.grantsReceived,
          ]);

          setFieldValue("form9External24", [
            res?.externalResearchGrants?.deptRecognizedForFundingCount,
          ]);

          setFieldValue("form9External34", [
            res?.externalResearchGrants?.countOfJrfAndSrf,
          ]);

          setFieldValue(
            "form9External1Doc",
            res?.externalResearchGrants?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "9.1", previewUrl: "" },
            ]
          );

          setFieldValue(
            "form9External44",
            res?.researchPublications?.iprGrantedCount
          );

          setFieldValue(
            "form9External45",
            res?.researchPublications?.iprPublishedCount
          );

          setFieldValue(
            "form9External45Doc",
            res?.researchPublications?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "9.2", previewUrl: "" },
            ]
          );

          setFieldValue(
            "form9External2",
            res?.researchPublications?.journalAndProceedingsCount
          );

          setFieldValue(
            "form9External21",
            res?.researchPublications?.bookAndChapterCount
          );

          setFieldValue(
            "form9External2Doc",
            res?.researchPublications?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "9.2", previewUrl: "" },
            ]
          );

          setFieldValue(
            "form9External3",
            res?.researchQuality?.highIndex || "0"
          );

          setFieldValue("form9External31", res?.researchQuality?.citationIndex);

          setFieldValue("form9External71", [
            res?.consultancyAndTraining?.consultancy?.projectsCount,
          ]);

          setFieldValue("form9External73", [
            res?.consultancyAndTraining?.consultancy?.revenueGenerated,
          ]);

          setFieldValue("form9External75", [
            res?.consultancyAndTraining?.training?.programsCount,
          ]);

          setFieldValue("form9External77", [
            res?.consultancyAndTraining?.training?.revenueGenerated,
          ]);

          setFieldValue(
            "form9External7Doc",
            res?.consultancyAndTraining?.supportingDocuments.length == 0 ||
              res?.consultancyAndTraining?.supportingDocuments == null
              ? [{ purpose: "", fileId: "", questionId: "9.4", previewUrl: "" }]
              : res?.consultancyAndTraining?.supportingDocuments
          );

          setFieldValue("form9External61", [
            res?.researchPublications?.iprGrantedCount,
            res?.researchPublications?.iprPublishedCount,
          ]);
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
      {/* 9.1 External Research Grants */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="9.1"
          key={"9.1"}
          ref={Ref}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("9.1 External Research Grants")}
              </Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Grants other than research projects not to be considered",
                      "Sponsorship to conferences / seminars, etc. to be avoided",
                      "The duration of the grant period should fall within the assessment period",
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
                  {t("9.1 External Research Grants")}
                </Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "Grants other than research projects not to be considered",
                        "Sponsorship to conferences / seminars, etc. to be avoided",
                        "The duration of the grant period should fall within the assessment period",
                        "Recognition letter received from respective awarding agencies",
                      ].map((item, index) => (
                        <li key={index}>{t(item)}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"9.1"}
                  attributeType={"autonomous"}
                />
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.1.1. Number of externally funded research projects through Government and Non-Government sources such as industry, corporate houses, national and international bodies (for non-Govt. grants not less than Rs.50 thousand each ) during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["9.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form9External12.name}
                  value={form9External12.value}
                  option={["Number of projects"]}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.1.2. Total grants received from government/non-government sources such as industry, corporate houses, national and international bodies  (for non-Govt. grants not less than Rs. 50 thousand each) for research project during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["9.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form9External14.name}
                  value={form9External14.value}
                  option={["Grants (INR in Lakhs)"]}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.1.3 Number of department and labs recognized for external funding DST-FIST, DRDO, CoE, UGC-SAP etc., during the last three years_"
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["9.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form9External24.name}
                  value={form9External24.value}
                  option={[
                    "Number of department and labs recognized for external funding DSTFIST, DRDO, CoE, UGCSAP etc ",
                  ]}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.1.4 Number of JRFs and SRFs in the institution during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["9.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form9External34.name}
                  value={form9External34.value}
                  option={["Number of JRFs and SRFs"]}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "e-Copies of sanction letters for research by Government and nongovernment sources such as industry, corporate houses, international bodies",
                          "Proof of bank transaction for grants received from non-government sources",
                        ].map((item, index) => (
                          <li key={index}>{t(item)}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form9External1Doc.value.map((item, idx) => (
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
                        QuestionData?.["9.1"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId="9.1"
                      nameFile={`form9External1Doc[${idx}].fileId`}
                      namepreviewUrl={`form9External1Doc[${idx}].previewUrl`}
                      namePurpose={`form9External1Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".xlsx,.xls"
                      maxFileSizeMB={2}
                      title="Choose a file"
                      placeholder="Choose a file"
                    />
                    {form9External1Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["9.1"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form9External1Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {idx === form9External1Doc.value.length - 1 &&
                      form9External1Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["9.1"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() => handleAdd("form9External1Doc", "9.1")}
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
            {QuestionData?.["9.1"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`9.questions[9.1]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["9.1"]?.review2?.reviewer2Message
                  }
                  groupId="c"
                  sectionId="9"
                  questionId="9.1"
                />
              )}

            {QuestionData?.["9.1"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["9.1"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["9.1"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 9.2 Research Publications */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="9.2"
          key={"9.2"}
          ref={Ref}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("9.2 Research Publications")}
              </Typography>
              <HelpTooltip
                title={t(
                  "Calendar year publications to be considered (Jan-Dec)"
                )}
              />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t("9.2 Research Publications and IPR")}
                </Typography>
                <HelpTooltip
                  title={t(
                    "Calendar year publications to be considered (Jan-Dec)"
                  )}
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"9.2"}
                  attributeType={"autonomous"}
                />
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 2 }}>
                  {t(
                    "9.2.1 Publications per teacher in peer-reviewed journals listed in Scopus/WoS, journals identified by the university as per UGC guidelines and in indexed conference proceedings (external) during the last three years."
                  )}
                </Typography>
                <Typography sx={{ mb: 2 }}>
                  {t(
                    "9.2.1.1 Total number of publications in peer-reviewed journals listed in Scopus/WoS, journals identified by the university as per UGC guidelines and in indexed conference proceedings (external) during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["9.2"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form9External2.name}
                    value={form9External2.value}
                    placeholder="Enter total publications"
                  />
                </FormControl>
              </Grid>
              {/* 9.2.2 Books and other publications per teacher */}
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 2 }}>
                  {t(
                    "9.2.2 Number of books published per teacher including Op-Ed articles, Research Reports/ Policy documents /book chapters and/or translated in Bhartiya Bhashas during the last three years"
                  )}
                </Typography>
                <Typography sx={{ mb: 2 }}>
                  {t(
                    "9.2.2.1 Number of books published including Op-Ed articles, Research Reports/ Policy documents /book chapters and/or translated in Bhartiya Bhashas during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["9.2"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form9External21.name}
                    value={form9External21.value}
                    placeholder="Enter total books/publications"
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
                          "List and links of papers published in journals listed in Scopus/WoS + Total No. of publications- Peer- reviewed conference proceedings",
                          "Links directing to the journal source-cite website in case of digital journals ",
                          "First page of books/chapters showing author affiliation and ISBN to be provided",
                          "Any other document in support the claim, if any",
                        ].map((item, index) => (
                          <li key={index}>{t(item)}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form9External2Doc.value.map((item, idx) => (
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
                        QuestionData?.["9.2"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId="9.2.2"
                      nameFile={`form9External2Doc[${idx}].fileId`}
                      namepreviewUrl={`form9External2Doc[${idx}].previewUrl`}
                      namePurpose={`form9External2Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".xlsx,.xls"
                      maxFileSizeMB={2}
                      title="Choose a file"
                      placeholder="Choose a file"
                    />
                    {form9External2Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["9.2"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form9External2Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {idx === form9External2Doc.value.length - 1 &&
                      form9External2Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["9.2"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() => handleAdd("form9External2Doc", "9.2")}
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
                  "9.2.3 Total number of IPR including published/granted patents, copyrights, trademarks, Geographical Indication (GI) and Design Registrations during the last three years"
                )}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12 }}>
              <FinancialYearField
                disabled={
                  disabled ||
                  QuestionData?.["9.2"]?.review2?.reviewer2Decision !=
                    "rejected"
                }
                name={form9External61.name}
                value={form9External61.value}
                option={[
                  `No. of IPRs granted: ${t(
                    "patent, copyright, trademark, Geographical Indication (GI), Design Registration"
                  )}`,
                  "No. of IPRs published patent, copyright, trademark, Geographical Indication (GI) and Design Registration",
                ]}
                label="Academic Year"
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                <Typography>{t("Supporting Document")}</Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "List and links of papers published in journals listed in Scopus/WoS + Total No. of publications- Peer- reviewed conference proceedings",
                        "Links directing to the journal source-cite website in case of digital journals ",
                        "First page of books/chapters showing author affiliation and ISBN to be provided",
                        "Any other document in support the claim, if any",
                      ].map((item, index) => (
                        <li key={index}>{t(item)}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              {form9External45Doc.value.map((item, idx) => (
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
                      QuestionData?.["9.2"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    QuestionId="9.2"
                    nameFile={`form9External45Doc[${idx}].fileId`}
                    namepreviewUrl={`form9External45Doc[${idx}].previewUrl`}
                    namePurpose={`form9External45Doc[${idx}].purpose`}
                    value={item.fileId}
                    acceptedFileTypes=".xlsx,.xls"
                    maxFileSizeMB={2}
                    title="Choose a file"
                    placeholder="Choose a file"
                  />
                  {form9External45Doc.value.length > 1 && (
                    <IconButton
                      disabled={
                        disabled ||
                        QuestionData?.["9.2"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      size="small"
                      onClick={() => handleRemove("form9External45Doc", idx)}
                      sx={{ ml: 1, color: "error.main" }}
                      aria-label="Remove this document"
                    >
                      <DeleteOutlineOutlinedIcon fontSize="small" />
                    </IconButton>
                  )}
                  {idx === form9External45Doc.value.length - 1 &&
                    form9External45Doc.value.length < 5 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["9.2"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleAdd("form9External45Doc", "9.2")}
                        sx={{ color: "#162F6A", ml: 1 }}
                        aria-label="Add another document"
                      >
                        <AddIcon fontSize="small" />
                      </IconButton>
                    )}
                </Box>
              ))}
            </Grid>
            {QuestionData?.["9.2"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`9.questions[9.2]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["9.2"]?.review2?.reviewer2Message
                  }
                  groupId="c"
                  sectionId="9"
                  questionId="9.2"
                />
              )}

            {QuestionData?.["9.2"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["9.2"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["9.2"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 9.3 Research Quality */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="9.3"
          key={"9.3"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t(
                  "9.3 Research Quality (Data will be fetched from Inflibnet)"
                )}
              </Typography>
              <HelpTooltip title={t("INFLIBNET will be verifying the data")} />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.3.1 Institutional h-indices from Scopus and Web of Science"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["9.3"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form9External3.name}
                    value={form9External3.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography>
                  {t(
                    "9.3.2 Institutional citation indices from Scopus and Web of Science"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["9.3"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form9External31.name}
                    value={form9External31.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
            </Grid>
            {QuestionData?.["9.3"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`9.questions[9.3]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["9.3"]?.review2?.reviewer2Message
                  }
                  groupId="c"
                  sectionId="9"
                  questionId="9.3"
                />
              )}

            {QuestionData?.["9.3"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["9.3"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["9.3"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 9.4 Consultancy and Training */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="9.4"
          key={"9.4"}
          ref={Ref}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("9.4 Consultancy and Training")}
              </Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Grants received for research projects are not to be included.",
                      "Consultancy fee from any sister institution / same Trust will not be considered.",
                      "Corporate training is inclusive of all monetized training",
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
                  {t("9.4 Consultancy and Training")}
                </Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "Grants received for research projects are not to be included.",
                        "Consultancy fee from any sister institution / same Trust will not be considered.",
                        "Corporate training is inclusive of all monetized training",
                      ].map((item, index) => (
                        <li key={index}>{t(item)}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"9.4"}
                  attributeType={"autonomous"}
                />
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              {/* 9.4.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="h6" sx={{ mb: 1 }}>
                  {t(
                    "9.4.1 Number of consultancy projects and their revenue during the last three years"
                  )}
                </Typography>
              </Grid>
              {/* 9.4.1.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.4.1 Number of consultancy projects year-wise during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["9.4"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form9External71.name}
                  value={form9External71.value}
                  option={["Number of consultancy projects"]}
                />
              </Grid>
              {/* 9.4.1.2 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.4.2 Revenue generated through consultancy projects year-wise during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["9.4"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form9External73.name}
                  value={form9External73.value}
                  option={[
                    "Revenue Generated through consultancy projects (INR in Lakhs)",
                  ]}
                />
              </Grid>
              {/* 9.4.2.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="h6" sx={{ mb: 1 }}>
                  {t(
                    "9.4.3 Number of training programmes (MDPs, EDPs, FDPs, etc.) in respective disciplines conducted during the last three years"
                  )}
                </Typography>
                {/* <Typography variant="body1" gutterBottom>
                  {t(
                    "9.4.2.1 Number of training programmes year-wise during the last three years"
                  )}
                </Typography> */}
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["9.4"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form9External75.name}
                  value={form9External75.value}
                  option={["Number of Training Programmes conducted"]}
                />
              </Grid>
              {/* 9.4.2.2 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.4.4 Revenue generated through training programmes year-wise during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["9.4"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form9External77.name}
                  value={form9External77.value}
                  option={[
                    "Revenue generated through training programmes (INR in Lakhs)",
                  ]}
                />
              </Grid>
              {/* Supporting Document */}
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Certified list of consultancy projects with details",
                          "CA/FO certified copies of audited statements of accounts indicating the revenue generated through corporate training/ consultancy",
                          "Certified list of Training Programmes conducted along with brief reports with date and captions",
                          "Proof of bank transactions for funds received highlighting the same",
                        ].map((item, index) => (
                          <li key={index}>{t(item)}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form9External7Doc.value.map((item, idx) => (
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
                        QuestionData?.["9.4"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId="9.4.2.2"
                      nameFile={`form9External7Doc[${idx}].fileId`}
                      namepreviewUrl={`form9External7Doc[${idx}].previewUrl`}
                      namePurpose={`form9External7Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".xlsx,.xls"
                      maxFileSizeMB={2}
                      title="Choose a file"
                      placeholder="Choose a file"
                    />
                    {form9External7Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["9.4"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form9External7Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {idx === form9External7Doc.value.length - 1 &&
                      form9External7Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["9.4"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() => handleAdd("form9External7Doc", "9.7")}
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
            {QuestionData?.["9.4"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`9.questions[9.4]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["9.4"]?.review2?.reviewer2Message
                  }
                  groupId="c"
                  sectionId="9"
                  questionId="9.4"
                />
              )}

            {QuestionData?.["9.4"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["9.4"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["9.4"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default ResearchAndInnovationRSATC;
