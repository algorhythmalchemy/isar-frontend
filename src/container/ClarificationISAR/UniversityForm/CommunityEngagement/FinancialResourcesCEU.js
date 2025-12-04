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
import HelpTooltip from "@/components/InputFields/HelpTool";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import SupportingDocument from "@/components/InputFields/SuportingDocument";

import { getFinancialResourcesManagement } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const FinancialResourcesCEU = ({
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

  // const [form4Financial1, errorForm4Financial1] = useField("form4Financial1");
  const [form4Financial12, errorForm4Financial12] =
    useField("form4Financial12");
  // const [form4Financial13, errorForm4Financial13] =
  //   useField("form4Financial13");
  const [form4Financial14, errorForm4Financial14] =
    useField("form4Financial14");
  const [form4Financial12Doc, errorForm4Financial12Doc] = useField(
    "form4Financial12Doc"
  );
  const [form4Financial14Doc, errorForm4Financial14Doc] = useField(
    "form4Financial14Doc"
  );

  // const [form4Financial2, errorForm4Financial2] = useField("form4Financial2");
  const [form4Financial22, errorForm4Financial22] =
    useField("form4Financial22");
  // const [form4Financial23, errorForm4Financial23] =
  //   useField("form4Financial23");
  const [form4Financial24, errorForm4Financial24] =
    useField("form4Financial24");
  const [form4Financial25, errorForm4Financial25] =
    useField("form4Financial25");
  const [form4Financial21Doc, errorForm4Financial21Doc] = useField(
    "form4Financial21Doc"
  );
  const [form4Financial22Doc, errorForm4Financial22Doc] = useField(
    "form4Financial22Doc"
  );

  const [form4Financial3, errorForm4Financial3] = useField("form4Financial3");

  const [form4Financial4, errorForm4Financial4] = useField("form4Financial4");
  const [form4Financial4Doc, errorForm4Financial4Doc] =
    useField("form4Financial4Doc");
  const [form4Financial5, errorForm4Financial5] = useField("form4Financial5");
  const [form4Financial5Doc, errorForm4Financial5Doc] =
    useField("form4Financial5Doc");

  const [form4Financial26, errorForm4Financial26] =
    useField("form4Financial26");
  const [form4Financial26Doc, errorForm4Financial26Doc] = useField(
    "form4Financial26Doc"
  );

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
      fetchFinancialResources();
    }
  }, [InstId, FieldId]);

  const fetchFinancialResources = async () => {
    try {
      const res = await getFinancialResourcesManagement(
        InstId,
        API_VARIANT_TYPE?.CE_UNIVERSITY
      );
      if (res) {
        setCountValue(3);

        setFieldValue("form4Financial12", [
          res?.capitalData?.capitalIncome?.data,
        ]);

        setFieldValue(
          "form4Financial12Doc",
          res?.capitalData?.capitalIncome?.supportingDocuments || [
            {
              purpose: "",
              fileId: "",
              questionId: "4.1.1.1",
              previewUrl: "",
            },
          ]
        );

        setFieldValue("form4Financial14", [
          res?.capitalData?.capitalExpenditure?.data,
        ]);

        setFieldValue(
          "form4Financial14Doc",
          res?.capitalData?.capitalExpenditure?.supportingDocuments || [
            {
              purpose: "",
              fileId: "",
              questionId: "4.1.1.2",
              previewUrl: "",
            },
          ]
        );

        setFieldValue("form4Financial4", [
          res?.capitalData?.capitalIncomeCommunity?.data,
        ]);

        setFieldValue(
          "form4Financial4Doc",
          res?.capitalData?.capitalIncomeCommunity?.supportingDocuments || [
            {
              purpose: "",
              fileId: "",
              questionId: "4.1.2.1",
              previewUrl: "",
            },
          ]
        );

        setFieldValue("form4Financial5", [
          res?.capitalData?.capitalExpenditureCommunity?.data,
        ]);

        setFieldValue(
          "form4Financial5Doc",
          res?.capitalData?.capitalExpenditureCommunity
            ?.supportingDocuments || [
            {
              purpose: "",
              fileId: "",
              questionId: "4.1.2.2",
              previewUrl: "",
            },
          ]
        );

        setFieldValue("form4Financial22", [
          res?.revenueData?.revenueIncome?.data,
        ]);

        setFieldValue(
          "form4Financial21Doc",
          res?.revenueData?.revenueIncome?.supportingDocuments || [
            {
              purpose: "",
              fileId: "",
              questionId: "4.2.1.1",
              previewUrl: "",
            },
          ]
        );

        setFieldValue("form4Financial24", [
          res?.revenueData?.revenueExpenditure?.data,
        ]);

        setFieldValue(
          "form4Financial22Doc",
          res?.revenueData?.revenueExpenditure?.supportingDocuments || [
            {
              purpose: "",
              fileId: "",
              questionId: "4.2.1.2",
              previewUrl: "",
            },
          ]
        );

        setFieldValue("form4Financial26", [
          res?.revenueData?.revenueCommunity?.data,
        ]);

        setFieldValue(
          "form4Financial26Doc",
          res?.revenueData?.revenueCommunity?.supportingDocuments || [
            {
              purpose: "",
              fileId: "",
              questionId: "4.2.2.1",
              previewUrl: "",
            },
          ]
        );

        setFieldValue(
          "form4Financial3",
          res?.financialSustainabilityControls?.supportingDocuments.map(
            (item) => ({
              optionId: item?.optionId,
              documents: item,
            })
          ) || []
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Grid container direction="column" spacing={3}>
      {/* 4.1.1 Capital Income vs Expenditure */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="4.1"
          key={"4.1"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t(
                  "4.1.1 Ratio of Capital/ Plan Income Vs  Capital/ Plan Expenditure"
                )}
              </Typography>
              <HelpTooltip title="Amount to be mentioned in Lakhs Example: Rs.50,000/- is to be mentioned as Rs.0.5/- Lakh" />
            </Box>

            <Grid container direction="column" spacing={2}>
              {/* 4.1.1 Income */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.1.1.1 The amount received towards Capital- Government grants, management contributions, loans, endowments, Community services etc. (INR in lakhs)"
                  )}
                </Typography>
                {/* <FormControl
                  component="fieldset"
                  error={Boolean(errorForm4Financial1.touched && errorForm4Financial1.error)}
                >
                  <InputTextField
                    name={form4Financial1.name}
                    value={form4Financial1.value}
                    label=""
                  />
                  {errorForm4Financial1.touched && errorForm4Financial1.error && (
                    <FormHelperText>{errorForm4Financial1.error}</FormHelperText>
                  )}
                </FormControl> */}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form4Financial12.name}
                  value={form4Financial12.value}
                  option={[
                    "Total amount received towards Capital Government grants, management contributions, loans, endowments,Community services etc.",
                  ]}
                  label="Financial Year"
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Audited income and expenditure statement of the institution highlighting the capital heads certified by CA/FO",
                          "Audit extracts of the same certified by CA/FO in the prescribed format (Refer Annexure III)",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form4Financial12Doc.value.map((item, idx) => (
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
                        QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"4.1.1.1"}
                      nameFile={`form4Financial12Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial12Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial12Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                      onChange={(file) => {
                        const updated = form4Financial12Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form4Financial12Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form4Financial12Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form4Financial12Doc: updated })
                        );
                      }}
                    />

                    {form4Financial12Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form4Financial12Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form4Financial12Doc.value.length - 1 &&
                      form4Financial12Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form4Financial12Doc", "4.1.1.1")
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

              {/* 4.1.2 Expenditure */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.1.1.2 The expenditure on various infrastructure like academic infrastructure, library, hostels, laboratory, equipments, residence, amenities, payment of rentals, etc (INR in lakhs)"
                  )}
                </Typography>
                {/* <FormControl
                  component="fieldset"
                  error={Boolean(errorForm4Financial13.touched && errorForm4Financial13.error)}
                >
                  <InputTextField
                    name={form4Financial13.name}
                    value={form4Financial13.value}
                    label=""
                  />
                  {errorForm4Financial13.touched && errorForm4Financial13.error && (
                    <FormHelperText>{errorForm4Financial13.error}</FormHelperText>
                  )}
                </FormControl> */}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form4Financial14.name}
                  value={form4Financial14.value}
                  option={[
                    "Total expenditure on infrastructure like academic infrastructure, library, hostels, laboratory, equipments, residences, amenities,etc payment of rentals",
                  ]}
                  label="Financial Year"
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Audited income and expenditure statement of the institution highlighting the capital heads certified by CA/FO",
                          "Audit extracts of the same certified by CA/FO in the prescribed format (Refer Annexure III)",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form4Financial14Doc.value.map((item, idx) => (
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
                        QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"4.1.1.2"}
                      nameFile={`form4Financial14Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial14Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial14Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                      onChange={(file) => {
                        const updated = form4Financial14Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form4Financial14Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form4Financial14Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form4Financial14Doc: updated })
                        );
                      }}
                    />

                    {form4Financial14Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form4Financial14Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form4Financial14Doc.value.length - 1 &&
                      form4Financial14Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form4Financial14Doc", "4.1.1.2")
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
          </CardContent>
        </Card>
      </Grid>

      {/* 4.1.2 Capital Income vs Expenditure */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6" gutterBottom>
                {t(
                  "4.1.2 Ratio of Capital/ Plan Income for Community services Vs  Capital/ Plan Expenditure towards Community services"
                )}
              </Typography>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.1.2.1 The amount received from Government & non-government sources towards capital expenditure of Community services"
                  )}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form4Financial4.name}
                  value={form4Financial4.value}
                  option={[
                    "Total amount received from Government & non government sources towards capital expenditure of Community service",
                  ]}
                  label="Financial Year"
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Audited income and expenditure statement of the institution highlighting the capital heads certified by CA/FO",
                          "Audit extracts of the same certified by CA/FO in the prescribed format (Refer Annexure III)",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form4Financial4Doc.value.map((item, idx) => (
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
                        QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"4.1.2.1"}
                      nameFile={`form4Financial4Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial4Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial4Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                      onChange={(file) => {
                        const updated = form4Financial4Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form4Financial4Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form4Financial4Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form4Financial4Doc: updated })
                        );
                      }}
                    />

                    {form4Financial4Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form4Financial4Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form4Financial4Doc.value.length - 1 &&
                      form4Financial4Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form4Financial4Doc", "4.1.2.1")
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
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.1.2.2 The Capital expenditure incurred towards Community services"
                  )}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form4Financial5.name}
                  value={form4Financial5.value}
                  option={[
                    "Total Capital expenditure incurred towards Community services",
                  ]}
                  label="Financial Year"
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Audited income and expenditure statement of the institution highlighting the capital heads certified by CA/FO",
                          "Audit extracts of the same certified by CA/FO in the prescribed format (Refer Annexure III)",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form4Financial5Doc.value.map((item, idx) => (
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
                        QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"4.1.2.2"}
                      nameFile={`form4Financial5Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial5Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial5Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                      onChange={(file) => {
                        const updated = form4Financial5Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form4Financial5Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form4Financial5Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form4Financial5Doc: updated })
                        );
                      }}
                    />

                    {form4Financial5Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form4Financial5Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form4Financial5Doc.value.length - 1 &&
                      form4Financial5Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form4Financial5Doc", "4.1.2.2")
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
            {QuestionData?.["4.1"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`4.questions[4.1]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["4.1"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="4"
                  questionId="4.1"
                />
              )}

            {QuestionData?.["4.1"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["4.1"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["4.1"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 4.2.1 Revenue Income vs Expenditure */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="4.2"
          key={"4.2"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("4.2.1 Ratio of Revenue Income Vs Revenue Expenditure")}
              </Typography>
            </Box>

            <Grid container direction="column" spacing={2}>
              {/* 4.2.1 Revenue Income */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.2.1.1 The revenue income from multiple sources like fees, R&D grants, salary grants, alumni contribution, consultancy, endowments, donations, scholarships, etc., (INR in lakhs)"
                  )}
                </Typography>
                {/* <FormControl
                  component="fieldset"
                  error={Boolean(errorForm4Financial2.touched && errorForm4Financial2.error)}
                >
                  <InputTextField
                    name={form4Financial2.name}
                    value={form4Financial2.value}
                    label=""
                  />
                  {errorForm4Financial2.touched && errorForm4Financial2.error && (
                    <FormHelperText>{errorForm4Financial2.error}</FormHelperText>
                  )}
                </FormControl> */}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["4.2"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form4Financial22.name}
                  value={form4Financial22.value}
                  option={[
                    "Total revenue income from multiple sources like fees, R&D grants, salary grants, alumni contribution, consultancy, endowments, donation, scholarships, etc",
                  ]}
                  label="Financial Year"
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Audited income and expenditure statement of the institution highlighting the revenue heads certified by CA/FO",
                          "Audit extracts of the same certified by CA/FO in the prescribed format (Refer Annexure III)",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form4Financial21Doc.value.map((item, idx) => (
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
                        QuestionData?.["4.2"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"4.2.1.1"}
                      nameFile={`form4Financial21Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial21Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial21Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                      onChange={(file) => {
                        const updated = form4Financial21Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form4Financial21Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form4Financial21Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form4Financial21Doc: updated })
                        );
                      }}
                    />

                    {form4Financial21Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["4.2"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form4Financial21Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form4Financial21Doc.value.length - 1 &&
                      form4Financial21Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["4.2"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form4Financial21Doc", "4.2.1.1")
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

              {/* 4.2.2 Revenue Income */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.2.1.2 The revenue expenditure on various heads like salaries, maintenance, administration, scholarships and assistance, electricity, transport, career guidance and skilling, employee benefits, extracurricular and cocurricular activities, etc., (INR in lakhs)"
                  )}
                </Typography>
                {/* <FormControl
                  component="fieldset"
                  error={Boolean(errorForm4Financial2.touched && errorForm4Financial2.error)}
                >
                  <InputTextField
                    name={form4Financial2.name}
                    value={form4Financial2.value}
                    label=""
                  />
                  {errorForm4Financial2.touched && errorForm4Financial2.error && (
                    <FormHelperText>{errorForm4Financial2.error}</FormHelperText>
                  )}
                </FormControl> */}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["4.2"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form4Financial24.name}
                  value={form4Financial24.value}
                  option={[
                    "Total revenue expenditure on various heads like salaries, maintenance, administration, scholarships and assistance, electricity, transport, career guidance and skilling, employee benefits, extracurricular and co-curricular activities, etc.",
                  ]}
                  label="Financial Year"
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Audited income and expenditure statement of the institution highlighting the revenue heads certified by CA/FO",
                          "Audit extracts of the same certified by CA/FO in the prescribed format (Refer Annexure III)",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form4Financial22Doc.value.map((item, idx) => (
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
                        QuestionData?.["4.2"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"4.2.1.2"}
                      nameFile={`form4Financial22Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial22Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial22Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                      onChange={(file) => {
                        const updated = form4Financial22Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form4Financial22Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form4Financial22Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form4Financial22Doc: updated })
                        );
                      }}
                    />

                    {form4Financial22Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["4.2"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form4Financial22Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form4Financial22Doc.value.length - 1 &&
                      form4Financial22Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["4.2"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form4Financial22Doc", "4.2.1.2")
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
                    "4.2.2  Percentage of CSR/Endowments funds  for Community service programs and researches out of the total revenue income during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form4Financial25.name}
                    value={form4Financial25.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.2.2.1 Total Amount received from CSR/Endowments funds for Community service programs and researches during the last three years"
                  )}
                </Typography>
              </Grid>
              <FinancialYearField
                disabled={
                  disabled ||
                  QuestionData?.["4.2"]?.review2?.reviewer2Decision !=
                    "rejected"
                }
                name={form4Financial26.name}
                value={form4Financial26.value}
                option={[
                  "Total Amount received from CSR/Endowments funds for Community service programs and researches",
                ]}
                label="Financial Year"
              />

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Audited income and expenditure statement of the institution highlighting the revenue heads certified by CA/FO",
                          "Audit extracts of the same certified by CA/FO in the prescribed format (Refer Annexure III)",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form4Financial26Doc.value.map((item, idx) => (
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
                        QuestionData?.["4.2"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"4.2.2.1"}
                      nameFile={`form4Financial26Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial26Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial26Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                      onChange={(file) => {
                        const updated = form4Financial26Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form4Financial26Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form4Financial26Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(
                          saveCEUniversityStep({ form4Financial26Doc: updated })
                        );
                      }}
                    />

                    {form4Financial26Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["4.2"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form4Financial26Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form4Financial26Doc.value.length - 1 &&
                      form4Financial26Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["4.2"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form4Financial26Doc", "4.2.2.1")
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
            {QuestionData?.["4.2"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`4.questions[4.2]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["4.2"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="4"
                  questionId="4.2"
                />
              )}

            {QuestionData?.["4.2"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["4.2"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["4.2"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 4.3 Financial Sustainability & Controls */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="4.3"
          key={"4.3"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("4.3 Financial Sustainability and Controls")}
              </Typography>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.3.1 Strategies for financial sustainability and Controls include"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["4.3"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  QuestionId="4.3"
                  name="form4Financial3"
                  value={form4Financial3.value}
                  options={[
                    t("Funds kept for exigencies"),
                    t("Internal audits"),
                    t("External/statutory audit"),
                    t("None of the above"),
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["4.3"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`4.questions[4.3]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["4.3"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="4"
                  questionId="4.3"
                />
              )}

            {QuestionData?.["4.3"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["4.3"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["4.3"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default FinancialResourcesCEU;
