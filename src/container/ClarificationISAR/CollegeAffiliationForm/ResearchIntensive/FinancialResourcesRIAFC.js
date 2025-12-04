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

import HelpTooltip from "@/components/InputFields/HelpTool";
import FinancialYearField from "@/components/InputFields/FincialYearField";
import SupportingDocument from "@/components/InputFields/SuportingDocument";

import { getFinancialResourcesManagement } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const FinancialResourcesRIAFC = ({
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

  const [form4Financial2, errorForm4Financial2] = useField("form4Financial2");
  const [form4Financial32Doc, errorForm4Financial32Doc] = useField(
    "form4Financial32Doc"
  );

  const [form4Financial5, errorForm4Financial5] = useField("form4Financial5");
  const [form4Financial6Doc, errorForm4Financial6Doc] =
    useField("form4Financial6Doc");
  const [form4Financial7, errorForm4Financial7] = useField("form4Financial7");

  const [form4Financial7Doc, errorForm4Financial7Doc] =
    useField("form4Financial7Doc");

  const [form4Financial8, errorForm4Financial8] = useField("form4Financial8");
  const [form4Financial8Doc, errorForm4Financial8Doc] =
    useField("form4Financial8Doc");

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

  const fetchFinancialResources = () => {
    getFinancialResourcesManagement(InstId, API_VARIANT_TYPE?.RS_COLLEGE)
      .then((res) => {
        if (res) {
          setCountValue(1);

          setFieldValue("form4Financial2", [
            res?.revenueData?.revenueIncome?.data || {
              year1: "",
              year2: "",
              year3: "",
            },
          ]);

          setFieldValue(
            "form4Financial32Doc",
            res?.revenueData?.revenueIncome?.supportingDocuments.length > 0 &&
              res?.revenueData?.revenueIncome?.supportingDocuments !== null
              ? res?.revenueData?.revenueIncome?.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    questionId: "4.1.1.1",
                    previewUrl: "",
                  },
                ]
          );

          setFieldValue("form4Financial5", [
            res?.revenueData?.revenueExpenditure?.data || {
              year1: "",
              year2: "",
              year3: "",
            },
          ]);

          setFieldValue(
            "form4Financial6Doc",
            res?.revenueData?.revenueExpenditure?.supportingDocuments.length >
              0 &&
              res?.revenueData?.revenueExpenditure?.supportingDocuments !== null
              ? res?.revenueData?.revenueExpenditure?.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    questionId: "4.1.1.2",
                    previewUrl: "",
                  },
                ]
          );

          setFieldValue("form4Financial7", [
            res?.revenueData?.fundGeneration?.data || {
              year1: "",
              year2: "",
              year3: "",
            },
          ]);

          setFieldValue("form4Financial8", [
            res?.revenueData?.researchFundExpenditure?.data || {
              year1: "",
              year2: "",
              year3: "",
            },
          ]);

          setFieldValue(
            "form4Financial7Doc",
            res?.revenueData?.fundGeneration?.supportingDocuments.length > 0 &&
              res?.revenueData?.fundGeneration?.supportingDocuments !== null
              ? res?.revenueData?.fundGeneration?.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    questionId: "4.1.2.1",
                    previewUrl: "",
                  },
                ]
          );
          setFieldValue(
            "form4Financial8Doc",
            res?.revenueData?.researchFundExpenditure?.supportingDocuments
              .length > 0 &&
              res?.revenueData?.researchFundExpenditure?.supportingDocuments !==
                null
              ? res?.revenueData?.researchFundExpenditure?.supportingDocuments
              : [
                  {
                    purpose: "",
                    fileId: "",
                    questionId: "4.2.2.1",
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
                {t("4.1.1 Ratio of Revenue Income Vs Revenue Expenditure")}
              </Typography>
              <HelpTooltip
                title={t(
                  "Amount to be mentioned in Lakhs Example: Rs.50,000/- is to be mentioned as Rs.0.5/- Lakh"
                )}
              />
            </Box>

            <Grid container direction="column" spacing={2}>
              {/* 4.1.1 Income */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.1.1.1 The revenue income from multiple sources like fees, R&D grants, salary grants, alumni contribution, consultancy, endowments, donation, scholarships, etc. (INR in lakhs) "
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
                  name={form4Financial2.name}
                  value={form4Financial2.value}
                  option={[
                    "Total revenue income from multiple sources like fees, R&D grants, salary grants,alumni contribution, consultancy, endowments, donation, scholarships, etc",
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
                          t(
                            "Audited income and expenditure statement of the institution highlighting the capital heads certified by CA/FO"
                          ),
                          t(
                            "Audit extracts of the same certified by CA/FO in the prescribed format (Refer Annexure III)"
                          ),
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form4Financial32Doc.value.map((item, idx) => (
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
                      nameFile={`form4Financial32Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial32Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial32Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                    />

                    {form4Financial32Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form4Financial32Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form4Financial32Doc.value.length - 1 &&
                      form4Financial32Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form4Financial32Doc", "4.1.1")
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
              {/* 4.1.1.2 Expenditure */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.1.1.2 The revenue expenditure on various heads like research funds, seed money, salaries, maintenance, administration, scholarships and assistance, electricity, transport, career guidance and skilling, employee benefits, extracurricular and co-curricular activities, etc. (INR in lakhs) "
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
                  name={form4Financial5.name}
                  value={form4Financial5.value}
                  option={[
                    "Total revenue expenditure on various heads like salaries, maintenance, administration, scholarships and assistance, electricity, transport, career guidance and skilling, employee benefits, extracurricular and co-curricular activities,",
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
                            "Audited income and expenditure statement of the institution highlighting the capital heads certified by CA/FO"
                          ),
                          t(
                            "Audit extracts of the same certified by CA/FO in the prescribed format (Refer Annexure III)"
                          ),
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form4Financial6Doc.value.map((item, idx) => (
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
                      nameFile={`form4Financial6Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial6Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial6Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                    />

                    {form4Financial6Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form4Financial6Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form4Financial6Doc.value.length - 1 &&
                      form4Financial6Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form4Financial6Doc", "4.1.1.2")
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
                    "4.1.2 Percentage of fund generated for research and seed money out of the total income"
                  )}
                </Typography>

                <Typography gutterBottom>
                  {t(
                    "4.1.2.1 The revenue income from multiple sources like research funds, seed money, Support for attending research conferences"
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
                  name={form4Financial7.name}
                  value={form4Financial7.value}
                  option={[
                    "Total revenue income from sources though special schemes like Rural Infrastructure Development Fund (RIDF), PM USHA, DBT Star programs), special endowments",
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
                            "Audited income and expenditure statement of the institution highlighting the capital heads certified by CA/FO"
                          ),
                          t(
                            "Audit extracts of the same certified by CA/FO in the prescribed format (Refer Annexure III)"
                          ),
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form4Financial7Doc.value.map((item, idx) => (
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
                      nameFile={`form4Financial7Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial7Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial7Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                    />

                    {form4Financial7Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form4Financial7Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form4Financial7Doc.value.length - 1 &&
                      form4Financial7Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form4Financial7Doc", "4.1.2.1")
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

              {/*new */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.2.2 Percentage of Expenditure towards research and seed money out of the total expenditure"
                  )}
                </Typography>

                <Typography gutterBottom>
                  {t(
                    "4.2.2.1 Total Expenditure towards like research funds, seed money, Support for attending research conferences"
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
                  name={form4Financial8.name}
                  value={form4Financial8.value}
                  option={[
                    "Total Expenditure towards like research funds, seed money, Support for attending research conferences",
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
                            "Audited income and expenditure statement of the institution highlighting the capital heads certified by CA/FO"
                          ),
                          t(
                            "Audit extracts of the same certified by CA/FO in the prescribed format (Refer Annexure III)"
                          ),
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form4Financial8Doc.value.map((item, idx) => (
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
                      nameFile={`form4Financial8Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial8Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial8Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                    />

                    {form4Financial8Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form4Financial8Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form4Financial8Doc.value.length - 1 &&
                      form4Financial8Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form4Financial8Doc", "4.2.2.1")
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
    </Grid>
  );
};

export default FinancialResourcesRIAFC;
