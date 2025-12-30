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
import FinancialYearField from "@/components/InputFields/FincialYearField";
import GlobalTemplateDownload from "@/components/GlobalTemplateDownload/GlobalTemplateDownload";
import HelpTooltip from "@/components/InputFields/HelpTool";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import SupportingDocument from "@/components/InputFields/SuportingDocument";
import NaaCLoader from "@/components/NaaCLoader";

import { getSustainabilityOutcomes } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import YesNoField from "@/components/InputFields/YesNoField";
import InputTextField from "@/components/InputFields/InputTextField";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const SustainabilityOutcomesRARATC = ({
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
  const [form10Field12Doc, errorForm10Field12Doc] =
    useField("form10Field12Doc");
  const [form10Field22, errorForm10Field22] = useField("form10Field22"); // []
  const [form10Field29, errorForm10Field29] = useField("form10Field29");
  const [form10Field29Doc, errorForm10Field29Doc] =
    useField("form10Field29Doc");
  const [form10Field19, errorForm10Field19] = useField("form10Field19"); // []
  const [form10Field18, errorForm10Field18] = useField("form10Field18"); // []
  const [form10Field18Doc, errorform10Field18Doc] =
    useField("form10Field18Doc");
  const [form10Field122Doc, errorForm10Field122Doc] =
    useField("form10Field122Doc"); // [{ purpose, fileId }]
  const [form10Field96, errorForm10Field96] = useField("form10Field96");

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
    setLoading(true);
    getSustainabilityOutcomes(InstId, API_VARIANT_TYPE?.RAR_AUTO_COLLEGE)
      .then((res) => {
        if (res) {
          setCountValue(4);

          // setFieldValue("form10Field1",res?.)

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
            "form10Field96",
            res?.communityActivities?.sustainableDevelopmentGoals
              ?.addressedGoals
          );

          setFieldValue(
            "form10Field10Doc",
            res?.communityActivities?.supportingDocuments !== null &&
              res?.communityActivities?.supportingDocuments?.length > 0
              ? res?.communityActivities?.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    questionId: "10.1",
                    previewUrl: "",
                  },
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
            "form10Field19",
            res?.netZeroProgression?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form10Field22",
            res?.communityActivities?.economicBenefits?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          setFieldValue(
            "form10EconimicbenfitsDetails",
            res?.communityActivities?.economicBenefits
              ?.otherEconomicBenefitsDetails
          );
          setFieldValue(
            "form10Field29",
            res?.communityActivities?.localPolicyInfluence?.hasInfluenced?.toString()
          );
          setFieldValue(
            "form10NetOtherMeasureDetails",
            res?.netZeroProgression?.otherMeasureDetails
          );

          setFieldValue(
            "form10Field13",
            res?.greenAudits?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form10Field19",
            res?.netZeroProgression?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );

          setFieldValue(
            "form10Field12",
            res?.communityActivities?.livelihoodOppurtunities?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          setFieldValue(
            "form10OtherMeasureDetails",
            res?.communityActivities?.livelihoodOppurtunities
              ?.otherLivelihoodDetails
          );

          setFieldValue(
            "form10Field122Doc",
            res?.communityActivities?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "10.1", previewUrl: "" },
            ]
          );

          setFieldValue(
            "form10Field29Doc",
            res?.communityActivities?.localPolicyInfluence
              ?.supportingDocuments !== null &&
              res?.communityActivities?.localPolicyInfluence
                ?.supportingDocuments?.length > 0
              ? res?.communityActivities?.localPolicyInfluence
                  ?.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    questionId: "10.1.5",
                    previewUrl: "",
                  },
                ]
          );

          setFieldValue(
            "form10Field18",
            res?.greenAudits?.newsletterPublication?.isPublished?.toString()
          );

          setFieldValue(
            "form10Field18Doc",

            res?.greenAudits?.newsletterPublication?.supportingDocuments !==
              null &&
              res?.greenAudits?.newsletterPublication?.supportingDocuments
                ?.length > 0
              ? res?.greenAudits?.newsletterPublication?.supportingDocuments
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
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Grid container direction="column" spacing={3}>
      {loading && <NaaCLoader />}

      {/* 10.1 Community Activities */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="10.1"
          key={"10.1"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {"10.1 Community Activities/Promotion of SDGs"}
                </Typography>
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
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"10.1"}
                  attributeType={"autonomous"}
                />
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              {/* 10.1.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {
                    "10.1.1 Percentage of student’s participation in community activities during the last three years"
                  }
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form10Field1.name}
                    value={form10Field1.value}
                  />
                </FormControl>
              </Grid>
              {/* 10.1.1.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {
                    "10.1.1.1 Number of activities conducted by NSS/NCC and/or other recognized bodies for community engagement year-wise during the last three years"
                  }
                </Typography>
              </Grid>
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
                  label={"Academic Year"}
                />
              </Grid>
              {/* 10.1.1.2 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {
                    "10.1.1.2 Number of students who participated in activities conducted by NSS/NCC and/or other recognized bodies for community engagement year-wise during the last three years"
                  }
                </Typography>
              </Grid>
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
                    "Number of students who participated in activities conducted by NSS/NCC and/or other recognized bodies for community engagement",
                  ]}
                  label={"Academic Year"}
                />
              </Grid>
              {/* 10.1.2.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {
                    "10.1.2 Percentage of community activities conducted in collaboration with industry/NGOs/ professional bodies during the last three years"
                  }
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {
                    "10.1.2.1 Total number of community engagement activities conducted year-wise during the last three years"
                  }
                </Typography>
              </Grid>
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
                    "Total number of community engagement activities conducted",
                  ]}
                  label={"Academic Year"}
                />
              </Grid>
              {/* 10.1.2.2 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {
                    "10.1.2.2 Number of activities conducted in collaboration with industry/NGOs/ professional bodies for community engagement year-wise during the last three years"
                  }
                </Typography>
              </Grid>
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
                  label={"Academic Year"}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{"Supporting Document"}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "List and report for each community activity, with a specific mention of the number of students who participated and the details of the collaborating agency certified by the competent authority",
                          "Photographs, media articles and any other supporting documents of relevance with proper captions and dates to be provided",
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
                      placeholder="Choose a file"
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
              <Grid size={{ xs: 12 }}>
                <Typography variant="h6">
                  {
                    "10.1.3 HEI’s intervention led to green livelihood opportunities in the rural/remote location"
                  }
                </Typography>
              </Grid>

              <MultiSelectCheckboxField
                disabled={
                  disabled ||
                  QuestionData?.["10.1"]?.review2?.reviewer2Decision !=
                    "rejected"
                }
                QuestionId="10.1.3"
                name="form10Field12"
                value={form10Field12.value}
                otherDetailsName={"form10OtherMeasureDetails"}
                options={[
                  "organic farming",
                  "solar techician roles",
                  "agriculture entrepreneur",
                  "Any other, please specify",
                  "None of the above",
                ]}
              />

              <Grid size={{ xs: 12 }}>
                <Typography variant="h6">
                  {
                    "10.1.4 Economic benefits to rural/remote location community members as a result of sustainability programs"
                  }
                </Typography>
              </Grid>

              <MultiSelectCheckboxField
                disabled={
                  disabled ||
                  QuestionData?.["10.1"]?.review2?.reviewer2Decision !=
                    "rejected"
                }
                QuestionId="10.1.4"
                name="form10Field22"
                value={form10Field22.value}
                otherDetailsName={"form10EconimicbenfitsDetails"}
                options={[
                  "reduced energy bills",
                  "increased income from ecofriendly enterprises",
                  "Agricultural productivity",
                  "Cost Savings for Households",
                  "Funding and Market Linkages",
                  "Entrepreneurship Development",
                  "None of the above",
                ]}
              />

              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {
                    "10.1.5 Has the HEI influenced local policy or governance by working with panchayats or municipalities on sustainability planning ?"
                  }
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorForm10Field29.touched && errorForm10Field29.error
                  )}
                >
                  <YesNoField
                    disabled={
                      disabled ||
                      QuestionData?.["10.1"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form10Field29.name}
                    value={form10Field29.value}
                  />
                  {errorForm10Field29.touched && errorForm10Field29.error && (
                    <FormHelperText>{errorForm10Field29.error}</FormHelperText>
                  )}
                </FormControl>

                {form10Field29?.value?.toString() == "true" && (
                  <Box>
                    <Box sx={{ display: "flex", mt: 2 }}>
                      <Typography>{"Supporting Document"}</Typography>
                      <HelpTooltip
                        title={
                          "Approved Minutes of BoS/Academic Council / Senate meetings, highlighting the articulation of the POs, COs and PEOs/PSOs"
                        }
                      />
                    </Box>

                    {form10Field29Doc?.value?.map((item, idx) => (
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
                            QuestionData?.["10.1"]?.review2
                              ?.reviewer2Decision != "rejected"
                          }
                          QuestionId={"10.1.5"}
                          nameFile={`form10Field29Doc[${idx}].fileId`}
                          namepreviewUrl={`form10Field29Doc[${idx}].previewUrl`}
                          namePurpose={`form10Field29Doc[${idx}].purpose`}
                          value={item.fileId}
                          acceptedFileTypes=".pdf,.xls,.xlsx"
                          maxFileSizeMB={10}
                          title="Choose a file"
                          placeholder="upload supporting document"
                        />
                      </Box>
                    ))}
                  </Box>
                )}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography variant="h6">
                  {
                    "10.1.6 Number of Sustainable Development Goals (SDGs) addressed by HEI through rural/remote location community initiatives?"
                  }
                </Typography>

                <FormControl sx={{ mb: 3 }}>
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["10.1"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form10Field96.name}
                    value={form10Field96.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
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
                {"10.2 Water Conservation and Waste Management"}
              </Typography>
              {/* <HelpTooltip title="Year of graduation of latest Batch" /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {
                    "The institution effectively implements measures to conserve resources and manage waste through"
                  }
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
                    "Rainwater Harvesting structures like Bore well recharge, Open well Recharge, Check dams, percolation and the like",
                    "Waste water recycling and management",
                    "Segregation of Solid Waste at Source",
                    "Bio-Waste Management",
                    "e-Waste Management",
                    "Paper waste recycling",
                    "None of the above",
                  ]}
                />
              </Grid>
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
                {"10.3 Progressing towards Net Zero"}
              </Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Diesel generator set as backup cannot be considered in this metric",
                      "Bills for the purchase of equipments for the facilities claimed may be sought during verification",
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
                  {
                    "The facilities for alternate sources of energy and energy conservation measures in the institution includes"
                  }
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["10.3"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="10.3"
                  name="form10Field19"
                  value={form10Field19.value}
                  otherDetailsName={"form10NetOtherMeasureDetails"}
                  options={[
                    "Solar energy/Wind energy",
                    "Biogas plant",
                    "Sensor-based energy conservation",
                    "Use of LED bulbs/ power efficient equipment",
                    "Any other, please specify",
                    "None of the above",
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
                {"10.4 Green Audits and Initiatives"}
              </Typography>
              {/* <HelpTooltip title="Year of graduation of latest Batch" /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {
                    "10.4.1 Environmental Quality of the institution and its surrounding is regularly monitored by"
                  }
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["10.4"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="10.4"
                  name="form10Field13"
                  value={form10Field13.value}
                  options={[
                    "Green Audit",
                    "Energy Audit",
                    "Maintaining Clean and Green Campus",
                    "Use of electric vehicles",
                    "None of the above",
                  ]}
                />
              </Grid>
              <Typography variant="body1" gutterBottom>
                {
                  "10.4.2 Does HEI publish a Newsletter covering rural and remote areas activities?"
                }
              </Typography>

              <FormControl
                component="fieldset"
                error={Boolean(
                  errorForm10Field18.touched && errorForm10Field18.error
                )}
              >
                <YesNoField
                  disabled={
                    disabled ||
                    QuestionData?.["10.4"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form10Field18.name}
                  value={form10Field18.value}
                />
                {errorForm10Field18.touched && errorForm10Field18.error && (
                  <FormHelperText>{errorForm10Field18.error}</FormHelperText>
                )}
              </FormControl>
              {form10Field18?.value == "true" && (
                <Box>
                  <Box sx={{ display: "flex", mt: 2 }}>
                    <Typography>{"Supporting Document"}</Typography>
                  </Box>

                  {form10Field18Doc?.value?.map((item, idx) => (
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
                        QuestionId={"10.4.2"}
                        nameFile={`form10Field18Doc[${idx}].fileId`}
                        namepreviewUrl={`form10Field18Doc[${idx}].previewUrl`}
                        namePurpose={`form10Field18Doc[${idx}].purpose`}
                        value={item.fileId}
                        acceptedFileTypes=".pdf,.xls,.xlsx"
                        maxFileSizeMB={10}
                        title="Choose a file"
                        placeholder="upload supporting document"
                      />
                    </Box>
                  ))}
                </Box>
              )}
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
};

export default SustainabilityOutcomesRARATC;
