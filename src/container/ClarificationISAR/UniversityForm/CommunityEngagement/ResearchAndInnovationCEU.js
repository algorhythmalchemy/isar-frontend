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

const ResearchAndInnovationCEU = ({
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
  const [form9External13, errorForm9External13] = useField("form9External13");
  const [form9External14, errorForm9External14] = useField("form9External14");
  const [form9External1Doc, errorForm9External1Doc] =
    useField("form9External1Doc");

  const [form9External2, errorForm9External2] = useField("form9External2");
  const [form9External21, errorForm9External21] = useField("form9External21");
  const [form9External22, errorForm9External22] = useField("form9External22");
  const [form9External2Doc, errorForm9External2Doc] =
    useField("form9External2Doc");

  const [form9External3, errorForm9External3] = useField("form9External3");
  const [form9External31, errorForm9External31] = useField("form9External31");

  const [form9External4, errorForm9External4] = useField("form9External4");
  const [form9External41, errorForm9External41] = useField("form9External41");
  const [form9External4Doc, errorForm9External4Doc] =
    useField("form9External4Doc");

  const [form9External5, errorForm9External5] = useField("form9External5");
  const [form9External51, errorForm9External51] = useField("form9External51");
  const [form9External5Doc, errorForm9External5Doc] =
    useField("form9External5Doc");

  // const [form9External6, errorForm9External6] = useField("form9External6");
  const [form9External61, errorForm9External61] = useField("form9External61");
  // const [form9External63, errorForm9External63] = useField("form9External63");
  const [form9External64, errorForm9External64] = useField("form9External64");
  const [form9External6Doc, errorForm9External6Doc] =
    useField("form9External6Doc");

  const [form9External7, errorForm9External7] = useField("form9External7");
  const [form9External71, errorForm9External71] = useField("form9External71");
  // const [form9External72, errorForm9External72] = useField("form9External72");
  const [form9External73, errorForm9External73] = useField("form9External73");
  // const [form9External74, errorForm9External74] = useField("form9External74");
  const [form9External75, errorForm9External75] = useField("form9External75");
  // const [form9External76, errorForm9External76] = useField("form9External76");
  const [form9External77, errorForm9External77] = useField("form9External77");
  const [form9External7Doc, errorForm9External7Doc] =
    useField("form9External7Doc");
  const [form9External8, errorform9External8] = useField("form9External8");
  const [form9External9, errorform9External9] = useField("form9External9");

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

  const fetchResearchAndInnovation = async () => {
    try {
      const res = await getResearchInnovationOutcomes(
        InstId,
        API_VARIANT_TYPE?.CE_UNIVERSITY
      );
      if (res) {
        setCountValue(7);

        setFieldValue("form9External12", [
          res?.externalResearchGrants?.projectsCount,
        ]);

        setFieldValue("form9External13", [
          res?.externalResearchGrants?.communityProjectsCount,
        ]);

        setFieldValue("form9External14", [
          res?.externalResearchGrants?.grantsReceived,
        ]);

        setFieldValue(
          "form9External1Doc",
          res?.externalResearchGrants?.supportingDocuments || [
            { purpose: "", fileId: "", questionId: "9.1", previewUrl: "" },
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
          "form9External22",
          res?.researchPublications?.publicationsCount
        );

        setFieldValue(
          "form9External2Doc",
          res?.researchPublications?.supportingDocuments || [
            { purpose: "", fileId: "", questionId: "9.2", previewUrl: "" },
          ]
        );

        setFieldValue("form9External3", res?.researchQuality?.highIndex || "0");

        setFieldValue("form9External31", res?.researchQuality?.citationIndex);

        setFieldValue("form9External4", res?.phdsAwarded?.phdsAwardedCount);

        setFieldValue(
          "form9External41",
          res?.phdsAwarded?.recognizedGuidesCount
        );
        // setFieldValue(
        //   "form9External6",
        //   res?.phdsAwarded?.recognizedGuideNumber1
        // );
        setFieldValue(
          "form9External7",
          res?.phdsAwarded?.phdsAwardedInSocialEventsCount
        );

        setFieldValue(
          "form9External4Doc",
          res?.phdsAwarded?.supportingDocuments || [
            { purpose: "", fileId: "", questionId: "9.4", previewUrl: "" },
          ]
        );

        setFieldValue("form9External5", res?.researchFellowships?.jrfSrfCount);

        setFieldValue(
          "form9External51",
          res?.researchFellowships?.phdScholarsCount
        );
        setFieldValue(
          "form9External9",
          res?.researchFellowships?.phdScholarFocusingOnJustice
        );

        setFieldValue(
          "form9External5Doc",
          res?.researchFellowships?.supportingDocuments || [
            { purpose: "", fileId: "", questionId: "9.5", previewUrl: "" },
          ]
        );

        setFieldValue("form9External61", [
          res?.intellectualProperty?.iprGranted,
          res?.intellectualProperty?.iprPublished,
        ]);

        setFieldValue("form9External64", [
          res?.intellectualProperty?.oerContributed,
        ]);

        setFieldValue(
          "form9External6Doc",
          res?.intellectualProperty?.supportingDocuments || [
            {
              purpose: "",
              fileId: "",
              questionId: "9.6",
              previewUrl: "",
            },
          ]
        );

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
          res?.consultancyAndTraining?.supportingDocuments || [
            { purpose: "", fileId: "", questionId: "9.7", previewUrl: "" },
          ]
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
          id="9.1"
          key={"9.1"}
          ref={Ref}
        >
          <CardContent>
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
                  attributeType={"university"}
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.1.1 Number of externally funded research projects through Government and Non-Government sources such as industry, corporate houses, international bodies (for non-govt. grants not less than Rs. 1 lakh each) during the last three years"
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
                    "9.1.2. Number of projects in collaboration with community-based participatory research"
                  )}
                </Typography>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["9.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form9External13.name}
                  value={form9External13.value}
                  option={[
                    "Number of projects in collaboration with communitybased participatory research",
                  ]}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.1.3 Total grants received from government/non-government sources such as industry, corporate houses, CSR/NGO national and international bodies (for non-govt. grants not less than Rs. 1 lakh each) for research project during the last three years"
                  )}
                </Typography>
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
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "e-Copies of sanction letters for research by Government and nongovernment sources such as industry, corporate houses, international bodies",
                          "Proof of bank transaction for grants received from non-government sources",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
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
                      QuestionId="9.1.3"
                      nameFile={`form9External1Doc[${idx}].fileId`}
                      namepreviewUrl={`form9External1Doc[${idx}].previewUrl`}
                      namePurpose={`form9External1Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                      onChange={(file) => {
                        const updated = form9External1Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form9External1Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form9External1Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form9External1Doc: updated })
                        );
                      }}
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
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="9.2"
          key={"9.2"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t("9.2 Research Publications")}
                </Typography>
                <HelpTooltip title="Calendar year publications to be considered (Jan-Dec)" />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"9.2"}
                  attributeType={"university"}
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
                    "9.2.1.1 Total number of publications in peer reviewed journals listed in Scopus/WoS, journals identified by the university as per UGC guidelines and in indexed conference proceedings (external) during the last three years"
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
                    label={t("Please Enter Number")}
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
                    "9.2.2.1 Total Number of books published per teacher including OpEd articles, Research Reports/ Policy documents /book chapters and/or translated in Bhartiya Bhashas during the last three years"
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
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 2 }}>
                  {t(
                    "9.2.3. No of publication focusing on social science research, water, health, climate change, crisis"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["9.2"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form9External22.name}
                    value={form9External22.value}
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
                          "List and links of papers published in journals listed in Scopus/WoS + Total No. of publications- Peer- reviewed conference proceedings",
                          "Links directing to the journal source-cite website in case of digital journals ",
                          "First page of books/chapters showing author affiliation and ISBN to be provided",
                          "Any other document in support the claim, if any",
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
                        QuestionData?.["9.2"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId="9.2.2.1"
                      nameFile={`form9External2Doc[${idx}].fileId`}
                      namepreviewUrl={`form9External2Doc[${idx}].previewUrl`}
                      namePurpose={`form9External2Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                      onChange={(file) => {
                        const updated = form9External2Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form9External2Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form9External2Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form9External2Doc: updated })
                        );
                      }}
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
              <Typography variant="h6">{t("9.3 Research Quality")}</Typography>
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
                    label={t("Please Enter Number")}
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
                    label={t("Please Enter Number")}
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
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="9.4"
          key={"9.4"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">{t("9.4 PhDs Awarded")}</Typography>
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"9.4"}
                  attributeType={"university"}
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={0.5}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.4.1 PhDs awarded per recognized guide during the last three years"
                  )}
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.4.1.1 Number of PhDs awarded by the institution during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["9.4"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form9External4.name}
                    value={form9External4.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Typography>
                      {t(
                        "9.4.1.2 Number of full-time teachers recognized as guides"
                      )}
                    </Typography>
                  </Box>
                  <Box mb={2}>
                    <GlobalTemplateDownload
                      questionId={"9.4b"}
                      attributeType={"university"}
                    />
                  </Box>
                </Box>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["9.4"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form9External41.name}
                    value={form9External41.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography variant="h6" gutterBottom>
                  {t(
                    "9.4.2 Number of PhDs awarded per recognized guide in social science research, water, health, climate change, crises etc by the institution during the last three years"
                  )}
                </Typography>
                {/* <FormControl component="fieldset">
                  <InputTextField
                    name={form9External6.name}
                    value={form9External6.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl> */}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.4.2.1 Number of PhDs awarded in social science research, water, health, climate change, crises etc by the institution during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["9.4"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form9External7.name}
                    value={form9External7.value}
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
                          "List of students awarded with PhDs duly certified by the competent authority",
                          "List of full-time teachers recognized as guides in the university, certified by the competent authorit ",
                          "Random 5% sample (system generated) copies of PhD Award letters, Certificates and guide ship letters may be sought during verification",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form9External4Doc.value.map((item, idx) => (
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
                      QuestionId="9.4.2"
                      nameFile={`form9External4Doc[${idx}].fileId`}
                      namepreviewUrl={`form9External4Doc[${idx}].previewUrl`}
                      namePurpose={`form9External4Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                      onChange={(file) => {
                        const updated = form9External4Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form9External4Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form9External4Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form9External4Doc: updated })
                        );
                      }}
                    />

                    {form9External4Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["9.4"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form9External4Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form9External4Doc.value.length - 1 &&
                      form9External4Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["9.4"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() => handleAdd("form9External4Doc", "9.4")}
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

      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="9.5"
          key={"9.5"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t("9.5 Research Fellowships")}
                </Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "Random 5% sample (system generated) of e-copies of fellowship award letters may be sought during verification",
                        "Research fellowships provided by the institution equivalent to UGC norms will be considered",
                      ].map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"9.5"}
                  attributeType={"university"}
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.5.1 Percentage of JRFs and SRFs among the enrolled PhD scholars in the institution during the last three years"
                  )}
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.5.1.1 The number of JRFs and SRFs among the enrolled PhD scholars in the institution during the last three years"
                  )}
                </Typography>

                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["9.5"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form9External5.name}
                    value={form9External5.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography>
                  {t(
                    "9.5.1.2 Number of PhD Scholars enrolled during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["9.5"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form9External51.name}
                    value={form9External51.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {t(
                    "9.5.2 Percentage of PhD scholars focussing on Social Issues/ Equity and Justice  during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form9External8.name}
                    value={form9External8.value}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography>
                  {t(
                    "9.5.2.1 Number of PhD scholars focussing on Social Issues/ Equity and Justice during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["9.5"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form9External9.name}
                    value={form9External9.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip title="Certified list of JRFs and SRFs, among the enrolled PhD scholars along with the details of the funding agency to be provided" />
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
                        QuestionData?.["9.5"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId="9.5.2"
                      nameFile={`form9External5Doc[${idx}].fileId`}
                      namepreviewUrl={`form9External5Doc[${idx}].previewUrl`}
                      namePurpose={`form9External5Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                      onChange={(file) => {
                        const updated = form9External5Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form9External5Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form9External5Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form9External5Doc: updated })
                        );
                      }}
                    />

                    {form9External5Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["9.5"]?.review2?.reviewer2Decision !=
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
                            QuestionData?.["9.5"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() => handleAdd("form9External5Doc", "9.5")}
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
            {QuestionData?.["9.5"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`9.questions[9.5]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["9.5"]?.review2?.reviewer2Message
                  }
                  groupId="c"
                  sectionId="9"
                  questionId="9.5"
                />
              )}

            {QuestionData?.["9.5"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["9.5"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["9.5"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="9.6"
          key={"9.6"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t("9.6 Intellectual Property")}
                </Typography>
                <HelpTooltip title="Only those IPR granted in the name of the faculty with the institutional affiliation to the university working during the assessment period to be provided" />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"9.6"}
                  attributeType={"university"}
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.6.1 Total number of IPR including published/granted patents, copyrights, trademarks, Geographical Indication (GI) and Design Registrations during the last three years"
                  )}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["9.6"]?.review2?.reviewer2Decision !=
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
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.6.2 Total number of OER contributed in the last three years"
                  )}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["9.6"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form9External64.name}
                  value={form9External64.value}
                  option={["No. od OER"]}
                  label="Academic Year"
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box>
                  <Box sx={{ display: "flex", mt: 2 }}>
                    <Typography>{t("Supporting Document")}</Typography>
                    <HelpTooltip title="e-copies of certificate of registration of patents, copyright, trademark, Geographical Indication (GI) and Design Registration" />
                  </Box>

                  {form9External6Doc.value.map((item, idx) => (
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
                          QuestionData?.["9.6"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        QuestionId={"9.6"}
                        nameFile={`form9External6Doc[${idx}].fileId`}
                        namepreviewUrl={`form9External6Doc[${idx}].previewUrl`}
                        namePurpose={`form9External6Doc[${idx}].purpose`}
                        value={item.fileId}
                        acceptedFileTypes=".pdf,.xls,.xlsx"
                        maxFileSizeMB={10}
                        title="Choose a file"
                        placeholder="upload supporting document"
                        onChange={(file) => {
                          const updated = form9External6Doc.value.map((d, i) =>
                            i === idx ? { ...d, fileItem: file } : d
                          );
                          dispatch(
                            saveCEUniversityStep({ form9External6Doc: updated })
                          );
                        }}
                        onDescriptionChange={(desc) => {
                          const updated = form9External6Doc.value.map((d, i) =>
                            i === idx ? { ...d, discription: desc } : d
                          );
                          dispatch(
                            saveCEUniversityStep({ form9External6Doc: updated })
                          );
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              </Grid>
            </Grid>
            {QuestionData?.["9.6"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`9.questions[9.6]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["9.6"]?.review2?.reviewer2Message
                  }
                  groupId="c"
                  sectionId="9"
                  questionId="9.6"
                />
              )}

            {QuestionData?.["9.6"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["9.6"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["9.6"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="9.7"
          key={"9.7"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t("9.7 Consultancy and Training")}
                </Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "Grants received for research projects are not to be included.",
                        "Consultancy fee from any sister institution / same Trust will not be considered.",
                        "Corporate training is inclusive of all monetized training",
                      ].map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"9.7"}
                  attributeType={"university"}
                />
              </Box>
            </Box>
            {/* <Typography sx={{ mb: 1 }}>
              {t(
                "9.7.1 Number of community based consultancy projects and their revenue during the last three years"
              )}
            </Typography> */}
            <Grid container direction="column" spacing={2}>
              {/* 9.7.1.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.7.1 Number of community based consultancy projects year wise during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["9.7"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form9External71.name}
                  value={form9External71.value}
                  option={["community basedNumber of consultancy projects"]}
                />
              </Grid>

              {/* 9.7.1.2 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.7.2 Revenue generated through consultancy projects year-wise during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["9.7"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form9External73.name}
                  value={form9External73.value}
                  option={[
                    "Revenue Generated through consultancy projects (INR in Lakhs)",
                  ]}
                />
              </Grid>

              {/* 9.7.2.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.7.3 Number of training  and social welfare programmes (MDPs, EDPs, FDPs, etc.) in respective disciplines conducted and revenue generated during the last three years"
                  )}
                </Typography>
                {/* <Typography variant="body1" gutterBottom>
                  {t(
                    "9.7.2.1 Number of training  social welfare programmes year-wise during the last three years"
                  )}
                </Typography> */}
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["9.7"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form9External75.name}
                  value={form9External75.value}
                  option={["Number of Training Programmes conducted"]}
                />
              </Grid>

              {/* 9.7.2.2 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "9.7.4 Revenue generated through training programmes year-wise during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["9.7"]?.review2?.reviewer2Decision !=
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
                          <li key={index}>{item}</li>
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
                        QuestionData?.["9.7"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId="9.7.2.2"
                      nameFile={`form9External7Doc[${idx}].fileId`}
                      namepreviewUrl={`form9External7Doc[${idx}].previewUrl`}
                      namePurpose={`form9External7Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                      onChange={(file) => {
                        const updated = form9External7Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form9External7Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form9External7Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form9External7Doc: updated })
                        );
                      }}
                    />

                    {form9External7Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["9.7"]?.review2?.reviewer2Decision !=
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
                            QuestionData?.["9.7"]?.review2?.reviewer2Decision !=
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
            {QuestionData?.["9.7"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`9.questions[9.7]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["9.7"]?.review2?.reviewer2Message
                  }
                  groupId="c"
                  sectionId="9"
                  questionId="9.7"
                />
              )}

            {QuestionData?.["9.7"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["9.7"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["9.7"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default ResearchAndInnovationCEU;
