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

function ResearchAndInnovationMDAFC({
  SubmitForm,
  setCountValue,
  disabled,
  QuestionData,
  Ref,
  FieldId,
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [form9External1, errorForm9External1] = useField("form9External1");

  const [form9External7, errorForm9External7] = useField("form9External7");
  const [form9External6, errorForm9External6] = useField("form9External6");

  const [form9External2Doc, errorForm9External2Doc] =
    useField("form9External2Doc");
  const [form9External3, errorForm9External3] = useField("form9External3");
  const [form9External4, errorForm9External4] = useField("form9External4");
  const [form9External5Doc, errorForm9External5Doc] =
    useField("form9External5Doc");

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
    getResearchInnovationOutcomes(InstId, API_VARIANT_TYPE?.MLT_COLLEGE)
      .then((res) => {
        if (res) {
          setCountValue(2);
          setFieldValue("form9External1", [
            res?.externalResearchGrants?.projectsCount,
          ]);
          setFieldValue("form9External6", [
            res?.externalResearchGrants?.multiDisciplinaryResearchProjects,
          ]);
          setFieldValue(
            "form9External2Doc",
            res?.externalResearchGrants?.supportingDocuments?.length > 0 &&
              res?.externalResearchGrants?.supportingDocuments !== null
              ? res?.externalResearchGrants?.supportingDocuments
              : [{ purpose: "", fileId: "", questionId: "9.1", previewUrl: "" }]
          );

          setFieldValue(
            "form9External3",
            res?.researchPublications?.journalAndProceedingsCount
          );

          setFieldValue(
            "form9External4",
            res?.researchPublications?.bookAndChapterCount
          );

          setFieldValue(
            "form9External7",
            res?.researchPublications?.publicationsCount
          );

          setFieldValue(
            "form9External5Doc",
            res?.researchPublications?.supportingDocuments?.length > 0 &&
              res?.researchPublications?.supportingDocuments !== null
              ? res?.researchPublications?.supportingDocuments
              : [{ purpose: "", fileId: "", questionId: "9.2", previewUrl: "" }]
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
          id="9.1"
          key={"9.1"}
          ref={Ref}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">9.1 External Research Grants</Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Grants other than research projects not to be considered",
                      "Sponsorship to conferences / seminars, etc. to be avoided",
                      "The duration of the grant period should fall within the assessment period",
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
                  {t("9.1 External Research Grants")}
                </Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        t(
                          "Grants other than research projects not to be considered"
                        ),
                        t(
                          "Sponsorship to conferences / seminars, etc. to be avoided"
                        ),
                        t(
                          "The duration of the grant period should fall within the assessment period"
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
                  questionId={"9.1"}
                  attributeType={"affiliated"}
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.1.1 Total grants received from government/non government sources such as industry, corporate houses, national and international bodies (for non- govt. grants not less than Rs. 25 thousand per project) for research project during the last three years."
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
                  name={form9External1.name}
                  value={form9External1.value}
                  option={["Grants (INR in Lakhs) "]}
                />
              </Grid>

              {/* {New 9.1.3} */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.1.2 Number of externally funded multidisciplinary research projects received from Government and Non-Government sources such as industry, corporate houses, international bodies"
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
                  name={form9External6.name}
                  value={form9External6.value}
                  option={[
                    "multidisciplinary research projects (INR in Lakhs) ",
                  ]}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          t(
                            "e-Copies of sanction letters for research by Government and nongovernment sources such as industry, corporate houses, international bodies"
                          ),
                          t(
                            "Proof of bank transaction for grants received from non-government sources"
                          ),
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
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
                        QuestionData?.["9.1"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"9.1.1"}
                      nameFile={`form9External2Doc[${idx}].fileId`}
                      namepreviewUrl={`form9External2Doc[${idx}].previewUrl`}
                      namePurpose={`form9External2Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                    />

                    {form9External2Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["9.1"]?.review2?.reviewer2Decision !=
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
                            QuestionData?.["9.1"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() => handleAdd("form9External2Doc", "9.1")}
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
              <Typography variant="h6">9.2 Research Publications</Typography>
              <HelpTooltip title="Calendar year publications to be considered (Jan-Dec)" />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t("9.2 Research Publications")}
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
                  attributeType={"affiliated"}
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
                    name={form9External3.name}
                    value={form9External3.value}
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
                    "9.2.2.1 Total Number of books published per teacher including Op-Ed articles, Research Reports/ Policy documents /book chapters and/or translated in Bhartiya Bhashas during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["9.2"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form9External4.name}
                    value={form9External4.value}
                    placeholder="Enter total books/publications"
                  />
                </FormControl>
              </Grid>

              {/* 9.2.3 new */}
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 2 }}>
                  {t(
                    "9.2.3 Publications per teacher in peer-reviewed journals listed in Scopus/WoS, journals identified by the university as per UGC guidelines and in indexed conference proceedings (external) In multidisciplinary areas during the last three years.   "
                  )}
                </Typography>
                <Typography sx={{ mb: 2 }}>
                  {t(
                    "9.2.3.1 Total number Publications per teacher in peer-reviewed journals listed in Scopus/WoS, journals identified by the university as per UGC guidelines and in indexed conference proceedings (external) In multidisciplinary areas"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["9.2"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form9External7.name}
                    value={form9External7.value}
                    placeholder="Enter total publications"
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
                            "List and links of papers published in journals listed in Scopus/WoS + Total No. of publications- Peer- reviewed conference proceedings"
                          ),
                          t(
                            "Links directing to the journal source-cite website in case of digital journals"
                          ),
                          t(
                            "First page of books/chapters showing author affiliation and ISBN to be provided"
                          ),
                          t("Any other document in support the claim, if any"),
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form9External5Doc.value.map((item, idx) => (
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
                      QuestionId="9.2.2.1"
                      nameFile={`form9External5Doc[${idx}].fileId`}
                      namepreviewUrl={`form9External5Doc[${idx}].previewUrl`}
                      namePurpose={`form9External5Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                    />

                    {form9External5Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["9.2"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form9External5Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form9External5Doc.value.length - 1 &&
                      form9External5Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["9.2"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() => handleAdd("form9External5Doc", "9.2")}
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
    </Grid>
  );
}

export default ResearchAndInnovationMDAFC;
