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
import FinancialYearField from "@/components/InputFields/FincialYearField";
import GlobalTemplateDownload from "@/components/GlobalTemplateDownload/GlobalTemplateDownload";
import HelpTooltip from "@/components/InputFields/HelpTool";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import SupportingDocument from "@/components/InputFields/SuportingDocument";

import { getSustainabilityOutcomes } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

function SustainabilityOutcomesCEAFC({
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

  const [form10Field1, errorForm10Field1] = useField("form10Field1");
  const [form10Field3, errorForm10Field3] = useField("form10Field3"); // [{ year1, year2, year3 }]
  const [form10Field5, errorForm10Field5] = useField("form10Field5"); // [{ year1, year2, year3 }]
  const [form10Field7, errorForm10Field7] = useField("form10Field7"); // [{ year1, year2, year3 }]
  const [form10Field9, errorForm10Field9] = useField("form10Field9"); // [{ year1, year2, year3 }]
  const [form10Field10Doc, errorForm10Field10Doc] =
    useField("form10Field10Doc"); // [{ purpose, fileId }]

  const [form10Field11, errorForm10Field11] = useField("form10Field11"); // []
  const [form10Field12, errorForm10Field12] = useField("form10Field12"); // []
  const [form10Field13, errorForm10Field13] = useField("form10Field13"); // []
  const [form10Field14, errorForm10Field14] = useField("form10Field14");
  const [form10Field15, errorForm10Field15] = useField("form10Field15");
  const [form10Field16, errorForm10Field16] = useField("form10Field16");

  const [form10Field17, errorForm10Field17] = useField("form10Field17");
  const [form10Field17Doc, errorForm10Field17Doc] =
    useField("form10Field17Doc");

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
      fetchSustainabilityOutcomes();
    }
  }, [InstId, FieldId]);

  const fetchSustainabilityOutcomes = () => {
    getSustainabilityOutcomes(InstId, API_VARIANT_TYPE?.CE_COLLEGE)
      .then((res) => {
        if (res) {
          setCountValue(4);

          setFieldValue("form10Field3", [
            res?.communityActivities?.nssNccActivities?.activitiesConducted,
          ]);
          setFieldValue("form10Field5", [
            res?.communityActivities?.nssNccActivities?.studentsParticipated,
          ]);

          setFieldValue("form10Field7", [
            res?.communityActivities?.collaborationActivities
              ?.totalCommunityActivities,
          ]);
          setFieldValue("form10Field9", [
            res?.communityActivities?.collaborationActivities
              ?.collaborationActivitiesConducted,
          ]);

          setFieldValue(
            "form10Field10Doc",
            res?.communityActivities?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "10.1", previewUrl: "" },
            ]
          );

          setFieldValue(
            "form10Field11",

            res?.waterAndWasteManagement?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form10Field12",
            res?.netZeroProgression?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form10OtherMeasureDetails",
            res?.netZeroProgression?.otherMeasureDetails
          );

          setFieldValue(
            "form10Field13",
            res?.communityActivities?.communityEnvironmentalQuality?.supportingDocuments?.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          setFieldValue(
            "form10Field14",
            res?.communityActivities?.livelihoodOppurtunities?.supportingDocuments?.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          setFieldValue(
            "form10Field15",
            res?.communityActivities?.economicBenefits?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          setFieldValue(
            "form10Field16",
            res?.greenAudits?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );
          setFieldValue(
            "form10Field17",
            res?.greenAudits?.replicatedGreenModels?.noOfReplications || ""
          );
          // setFieldValue(
          //   "form10Field17Doc",
          //   res?.greenAudits?.replicatedGreenModels?.supportingDocuments || [
          //     { purpose: "", fileId: "", questionId: "10.4.2", previewUrl: "" },
          //   ]
          // );
          const greenModelDocs =
            res?.greenAudits?.replicatedGreenModels?.supportingDocuments;
          setFieldValue(
            "form10Field17Doc",
            greenModelDocs && greenModelDocs.length > 0
              ? greenModelDocs
              : [
                  {
                    purpose: "",
                    fileId: "",
                    questionId: "10.4.2",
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
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="10.1"
          key={"10.1"}
          ref={Ref}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">10.1 Community Activities</Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "May be supplemented with newspaper reports of events",
                      "Only extension activities for the benefit of the community will be considered",
                      "Exclude national festivals",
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
                  {t("10.1 Community Activities  / Promotion of SDGs")}
                </Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        t(
                          "May be supplemented with newspaper reports of events"
                        ),
                        t(
                          "Only extension activities for the benefit of the community will be considered"
                        ),
                        t("Exclude national festivals"),
                      ].map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"10.1"}
                  attributeType={"affiliated"}
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              {/* 10.1.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "10.1.1 Percentage of student’s participation in community activities to promote sustainability during the last three years"
                  )}
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorForm10Field1.touched && errorForm10Field1.error
                  )}
                >
                  <AutoFieldText
                    name={form10Field1.name}
                    value={form10Field1.value}
                  />
                  {errorForm10Field1.touched && errorForm10Field1.error && (
                    <FormHelperText>{errorForm10Field1.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>

              {/* 10.1.1.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "10.1.1.1 Number of Students who participated in activities conducted by NSS/NCC and/or others for community engagement year wise during last three years"
                  )}
                </Typography>
              </Grid>

              {/* fiscal-year picker for field3 */}
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["10.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form10Field3.name}
                  value={form10Field3.value}
                  option={[
                    "Number of activities conducted by NSS/NCC and/or other recognized bodies for community engagement",
                  ]}
                />
              </Grid>

              {/* 10.1.1.2 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "10.1.1.2 Number of students who participated in activities conducted by NSS/NCC and/or other recognized bodies for community engagement year-wise during the last three years"
                  )}
                </Typography>
              </Grid>

              {/* fiscal-year picker for field5 */}
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["10.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form10Field5.name}
                  value={form10Field5.value}
                  option={[
                    t(
                      "Number of students who participated in activities conducted by NSS/NCC and/or other recognized bodies for community engagement"
                    ),
                  ]}
                />
              </Grid>

              {/* 10.1.2.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "10.1.2 Percentage of community activities conducted by NSS/NCC and /or other in collaboration with industry/NGOs/ professional bodies during the last three years"
                  )}
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "10.1.2.1 Total number of community engagement activities conducted by NSS/NCC and /or other year-wise during the last three years"
                  )}
                </Typography>
              </Grid>

              {/* fiscal-year picker for field7 */}
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["10.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form10Field7.name}
                  value={form10Field7.value}
                  option={[
                    t(
                      "Total number of community engagement activities conducted"
                    ),
                  ]}
                />
              </Grid>

              {/* 10.1.2.2 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "10.1.2.2 Number of activities conducted by NSS/NCC and /or other in collaboration with industry/NGOs/ professional bodies for community engagement year-wise during the last three years"
                  )}
                </Typography>
              </Grid>

              {/* fiscal-year picker for field9 */}
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["10.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form10Field9.name}
                  value={form10Field9.value}
                  option={[
                    "Number of activities conducted in collaboration with industry/NGOs/ professional bodies for community engagement",
                  ]}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "10.1.3 Initiatives taken by the HEI to improve community environmental quality"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["10.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="10.1.3"
                  name="form10Field13"
                  value={form10Field13.value}
                  options={[
                    t("reduced pollution"),
                    t("increased green cover"),
                    t("improved waste management"),
                    t("reduction in carbon footprint/energy usage"),
                    t("None of the above"),
                  ]}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "10.1.4 HEI’s intervention led to green livelihood opportunities in the community"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["10.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="10.1.4"
                  name="form10Field14"
                  value={form10Field14.value}
                  otherDetailsName={"form10otherSpecify1"}
                  options={[
                    t("organic farming"),
                    t("solar technician roles"),
                    t("agriculture entrepreneur"),
                    t("Any other, please specify"),
                    t("None of the above"),
                  ]}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "10.1.5 Economic benefits to community members as a result of sustainability programs"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["10.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="10.1.5"
                  name="form10Field15"
                  value={form10Field15.value}
                  otherDetailsName={"form10otherSpecify2"}
                  options={[
                    t("reduced energy bills"),
                    t("increased income from eco-friendly enterprises"),
                    t("Any other, please specify"),
                    t("None of the above"),
                  ]}
                />
              </Grid>

              {/* Supporting Docs */}

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          t(
                            "List and report for each community activity, with a specific mention of the number of students who participated and the details of the collaborating agency certified by the competent authority"
                          ),
                          t(
                            "Photographs, media articles and any other supporting documents of relevance with proper captions and dates to be provided"
                          ),
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form10Field10Doc.value.map((item, idx) => (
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
                        QuestionData?.["10.1"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId="10.1.2.2"
                      nameFile={`form10Field10Doc[${idx}].fileId`}
                      namepreviewUrl={`form10Field10Doc[${idx}].previewUrl`}
                      namePurpose={`form10Field10Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                    />

                    {form10Field10Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["10.1"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form10Field10Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this documents"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form10Field10Doc.value.length - 1 &&
                      form10Field10Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["10.1"]?.review2
                              ?.reviewer2Decision != "rejected"
                          }
                          size="small"
                          onClick={() => handleAdd("form10Field10Doc", "10.1")}
                          sx={{ color: "#162F6A", ml: 1 }}
                          aria-label="Add another documents"
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                      )}
                  </Box>
                ))}
              </Grid>
            </Grid>
            {QuestionData?.["10.1"]?.review2?.reviewer2Decision ===
              "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`10.questions[10.1]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["10.1"]?.review2?.reviewer2Message
                  }
                  groupId="c"
                  sectionId="10"
                  questionId="10.1"
                />
              )}

            {QuestionData?.["10.1"]?.review2?.reviewer2Decision ===
              "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["10.1"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["10.1"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 10.2 Water Conservation */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="10.2"
          key={"10.2"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("10.2 Water Conservation and Waste Management")}
              </Typography>
              {/* <HelpTooltip title="Year of graduation of latest Batch" /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "10.2.1 The institution effectively implements measures to conserve resources and manage waste through"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["10.2"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="10.2"
                  name="form10Field11"
                  value={form10Field11.value}
                  options={[
                    t(
                      "Rainwater Harvesting structures like Bore well recharge, Open well Recharge, Check dams, percolation and the like"
                    ),
                    t("Waste water recycling and management"),
                    t("Segregation of Solid Waste at Source"),
                    t("Bio-Waste Management"),
                    t("e-Waste Management"),
                    // t("Bio-Medical Waste management"),
                    t("Paper waste recycling"),
                    t("Any other, please specify"),
                    t("None of the above"),
                  ]}
                />
              </Grid>

              {QuestionData?.["10.2"]?.review2?.reviewer2Decision ===
                "rejected" &&
                !disabled && (
                  <CommonClarificationField
                    SubmitForm={SubmitForm}
                    FormName={`10.questions[10.2]clarification.heiResponse`}
                    ClarificationMessage={
                      QuestionData?.["10.2"]?.review2?.reviewer2Message
                    }
                    groupId="c"
                    sectionId="10"
                    questionId="10.2"
                  />
                )}

              {QuestionData?.["10.2"]?.review2?.reviewer2Decision ===
                "rejected" &&
                disabled && (
                  <CommonCalrificationReplay
                    message={QuestionData?.["10.2"]?.review2?.reviewer2Message}
                    reply={QuestionData?.["10.2"]?.clarification?.heiResponse}
                  />
                )}

              {/* reuse supporting-docs block with form10Field10Doc if needed */}
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 10.3 Progressing towards Net Zero */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="10.3"
          key={"10.3"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("10.3 Progressing towards Net Zero")}
              </Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      t(
                        "Diesel generator set as backup cannot be considered in this metric"
                      ),
                      t(
                        "Bills for the purchase of equipments for the facilities claimed may be sought during verification"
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
                <Typography variant="body1" gutterBottom>
                  {t(
                    "10.3.1 The facilities for alternate sources of energy and energy conservation measures in the institution includes"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["10.3"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="10.3"
                  name="form10Field12"
                  value={form10Field12.value}
                  otherDetailsName={"form10OtherMeasureDetails"}
                  options={[
                    t("Solar energy / Wind energy"),
                    t("Biogas plant"),
                    // t("Wheeling to the Grid"),
                    t("Sensor-based energy conservation"),
                    t("Use of LED bulbs/ power efficient equipment"),
                    t("Any other, please specify"),
                    t("None of the above"),
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["10.3"]?.review2?.reviewer2Decision ===
              "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`10.questions[10.3]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["10.3"]?.review2?.reviewer2Message
                  }
                  groupId="c"
                  sectionId="10"
                  questionId="10.3"
                />
              )}
            {QuestionData?.["10.3"]?.review2?.reviewer2Decision ===
              "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["10.3"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["10.3"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 10.4 Green Audits and Initiatives */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="10.4"
          key={"10.4"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("10.4 Green Audits and Initiatives")}
              </Typography>
              {/* <HelpTooltip title="Year of graduation of latest Batch" /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "Environmental Quality of the institution and its surrounding is regularly monitored by"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["10.4"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="10.4"
                  name="form10Field16"
                  value={form10Field16.value}
                  options={[
                    // t("Green Audit"),
                    t("Energy Audit"),
                    t("Maintaining Clean and Green Campus"),
                    t("None of the above"),
                    // t("Use of electric vehicles"),
                  ]}
                />
              </Grid>
              <Grid size={{ xs: 12 }} mt={2}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "10.4.2 Number of local schools, local firm, or households replicated any green models demonstrated by the HEI?"
                  )}
                </Typography>
                <FormControl
                  fullWidth
                  error={Boolean(
                    errorForm10Field17.touched && errorForm10Field17.error
                  )}
                >
                  <AutoFieldText
                    name={form10Field17.name}
                    value={form10Field17.value}
                    placeholder="Enter a number"
                  />
                  {errorForm10Field17.touched && errorForm10Field17.error && (
                    <FormHelperText>{errorForm10Field17.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={t(
                      "Upload relevant documents, such as reports, case studies, or letters of confirmation."
                    )}
                  />
                </Box>
                {form10Field17Doc.value &&
                  form10Field17Doc.value.map((item, idx) => (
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
                          QuestionData?.["10.4"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        QuestionId="10.4.2"
                        nameFile={`form10Field17Doc[${idx}].fileId`}
                        namepreviewUrl={`form10Field17Doc[${idx}].previewUrl`}
                        namePurpose={`form10Field17Doc[${idx}].purpose`}
                        value={item.fileId}
                        acceptedFileTypes=".pdf,.doc,.docx,.xlsx,.xls"
                        maxFileSizeMB={5}
                        title="Choose a file"
                        placeholder="Upload supporting documents"
                      />

                      {form10Field17Doc.value.length > 1 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["10.4"]?.review2
                              ?.reviewer2Decision != "rejected"
                          }
                          size="small"
                          onClick={() => handleRemove("form10Field17Doc", idx)}
                          sx={{ ml: 1, color: "error.main" }}
                          aria-label="Remove this document"
                        >
                          <DeleteOutlineOutlinedIcon fontSize="small" />
                        </IconButton>
                      )}

                      {idx === form10Field17Doc.value.length - 1 &&
                        form10Field17Doc.value.length < 5 && (
                          <IconButton
                            disabled={
                              disabled ||
                              QuestionData?.["10.4"]?.review2
                                ?.reviewer2Decision != "rejected"
                            }
                            size="small"
                            onClick={() =>
                              handleAdd("form10Field17Doc", "10.4.2")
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
            {QuestionData?.["10.4"]?.review2?.reviewer2Decision ===
              "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`10.questions[10.4]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["10.4"]?.review2?.reviewer2Message
                  }
                  groupId="c"
                  sectionId="10"
                  questionId="10.4"
                />
              )}
            {QuestionData?.["10.4"]?.review2?.reviewer2Decision ===
              "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["10.4"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["10.4"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}

export default SustainabilityOutcomesCEAFC;
