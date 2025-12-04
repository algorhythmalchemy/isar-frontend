import React, { useEffect } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";

import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

import { useDispatch } from "react-redux";
import { useField, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";

import FinancialYearField from "@/components/InputFields/FincialYearField";
import HelpTooltip from "@/components/InputFields/HelpTool";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import SupportingDocument from "@/components/InputFields/SuportingDocument";

import { getFinancialResourcesManagement } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import FormControl from "@mui/material/FormControl";
import AutoFieldText from "@/components/InputFields/AutoFieldText";

import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const FinancialResourcesRARU = ({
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
  const [form4Financial21Doc, errorForm4Financial21Doc] = useField(
    "form4Financial21Doc"
  );
  const [form4Financial22Doc, errorForm4Financial22Doc] = useField(
    "form4Financial22Doc"
  );

  const [form4Financial3, errorForm4Financial3] = useField("form4Financial3");

  const [form4Financial422, errorForm4Financial422] =
    useField("form4Financial422");
  const [form4Financial4221, errorForm4Financial4221] =
    useField("form4Financial4221");
  const [form4Financial4221Doc, errorForm4Financial4221Doc] = useField(
    "form4Financial4221Doc"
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
        API_VARIANT_TYPE?.RAR_UNIVERSITY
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
              questionId: "4.1.1",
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
              questionId: "4.1.2",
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

        setFieldValue("form4Financial4221", [
          res?.revenueData?.fundGeneration?.data,
        ]);

        setFieldValue(
          "form4Financial4221Doc",
          res?.revenueData?.fundGeneration?.supportingDocuments || [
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
      {/* 4.1 Capital Income vs Expenditure */}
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
                {t("4.1 Ratio of Capital Income Vs Capital Expenditure")}
              </Typography>
              <HelpTooltip title="Amount to be mentioned in Lakhs Example: Rs.50,000/- is to be mentioned as Rs.0.5/- Lakh" />
            </Box>

            <Grid container direction="column" spacing={2}>
              {/* 4.1.1 Income */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.1.1 The amount received towards Capital- Government grants, management contributions, loans, endowments, etc. (INR in lakhs)"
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
                  name={form4Financial12.name}
                  value={form4Financial12.value}
                  option={[
                    "Total amount received towards Capital -Government grants, management contributions, loans, endowments, etc.",
                  ]}
                  label="Financial Year"
                  disabled={
                    disabled ||
                    QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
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
                      QuestionId={"4.1.1"}
                      disabled={
                        disabled ||
                        QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      nameFile={`form4Financial12Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial12Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial12Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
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
                            handleAdd("form4Financial12Doc", "4.1.1")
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
                    "4.1.2 The expenditure on various infrastructure like academic infrastructure, library, hostels, laboratory, equipments, residence, amenities, payment of rentals (INR in lakhs)"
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
                    "Total expenditure on infrastructure like academic infrastructure, library, hostels, laboratory, equipments, residences, amenities, payment of rentals",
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
                      QuestionId={"4.1.2"}
                      disabled={
                        disabled ||
                        QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      nameFile={`form4Financial14Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial14Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial14Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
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
                            handleAdd("form4Financial14Doc", "4.1.2")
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

      {/* 4.2 Revenue Income vs Expenditure */}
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
                {t("4.2 Ratio of Revenue Income Vs Revenue Expenditure")}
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
                          "Audited income and expenditure statement of the institution highlighting fund generated through special schemes like Rural Infrastructure Development Fund (RIDF), PM USHA, DBT Star programs), special endowments",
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
                      QuestionId={"4.2.1.1"}
                      disabled={
                        disabled ||
                        QuestionData?.["4.2"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      nameFile={`form4Financial21Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial21Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial21Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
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
                  name={form4Financial24.name}
                  value={form4Financial24.value}
                  option={[
                    "Total revenue expenditure on various heads like salaries, maintenance, administration, scholarships and assistance, electricity, transport, career guidance and skilling, employee benefits, extracurricular and co-curricular activities, etc.",
                  ]}
                  label="Financial Year"
                  disabled={
                    disabled ||
                    QuestionData?.["4.2"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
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
                          "Audited income and expenditure statement of the institution highlighting fund generated through special schemes like Rural Infrastructure Development Fund (RIDF), PM USHA, DBT Star programs), special endowments",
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
                      QuestionId={"4.2.2"}
                      disabled={
                        disabled ||
                        QuestionData?.["4.2"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      nameFile={`form4Financial22Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial22Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial22Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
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
                    "4.2.2 Percentage of fund generated through special schemes like Rural Infrastructure Development Fund (RIDF), PM USHA, DBT Star programs), special endowments out of the total income"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form4Financial422.name}
                    value={form4Financial422.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.2.2.1 The revenue income from multiple sources though special schemes like Rural Infrastructure Development Fund (RIDF), PM USHA, DBT Star programs), special endowments"
                  )}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["4.2"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form4Financial4221.name}
                  value={form4Financial4221.value}
                  option={[
                    "Total revenue income from sources though special schemes like Rural Infrastructure Development Fund (RIDF), PM USHA, DBT Star programs), special endowments",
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
                          "Audited income and expenditure statement of the institution highlighting fund generated through special schemes like Rural Infrastructure Development Fund (RIDF), PM USHA, DBT Star programs), special endowments",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form4Financial4221Doc.value.map((item, idx) => (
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
                      nameFile={`form4Financial4221Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial4221Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial4221Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                    />

                    {form4Financial4221Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["4.2"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() =>
                          handleRemove("form4Financial4221Doc", idx)
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form4Financial4221Doc.value.length - 1 &&
                      form4Financial4221Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["4.2"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form4Financial4221Doc", "4.2.2.1")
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
                  QuestionId="4.3"
                  disabled={
                    disabled ||
                    QuestionData?.["4.3"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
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

export default FinancialResourcesRARU;
