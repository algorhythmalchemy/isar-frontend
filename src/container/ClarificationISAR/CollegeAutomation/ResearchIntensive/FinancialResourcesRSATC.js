import React, { useEffect, useState } from "react";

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

import FinancialYearField from "@/components/InputFields/FincialYearField";
import HelpTooltip from "@/components/InputFields/HelpTool";
import SupportingDocument from "@/components/InputFields/SuportingDocument";
import NaaCLoader from "@/components/NaaCLoader";

import { getFinancialResourcesManagement } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const FinancialResourcesRSATC = ({
  setCountValue,
  disabled,
  QuestionData,
  SubmitForm,
  Ref,
  FieldId,
}) => {
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;
  const [loading, setLoading] = useState(false);

  const { values, setFieldValue } = useFormikContext();

  const [form4Financial22, errorForm4Financial22] =
    useField("form4Financial22");
  const [form4Financial21Doc, errorForm4Financial21Doc] = useField(
    "form4Financial21Doc"
  );
  const [form4Financial24, errorForm4Financial24] =
    useField("form4Financial24");
  const [form4Financial22Doc, errorForm4Financial22Doc] = useField(
    "form4Financial22Doc"
  );
  const [form4Financial26Doc, errorForm4Financial26Doc] = useField(
    "form4Financial26Doc"
  );
  const [form4Financial26, errorForm4Financial26] =
    useField("form4Financial26");

  const [form4Financial29Doc, errorForm4Financial29Doc] = useField(
    "form4Financial29Doc"
  );
  const [form4Financial29, errorForm4Financial29] =
    useField("form4Financial29");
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
    setLoading(true);
    getFinancialResourcesManagement(InstId, API_VARIANT_TYPE?.RS_AUTO_COLLEGE)
      .then((res) => {
        if (res) {
          setCountValue(1);

          // 4.1 Ratio of Capital Income Vs Capital Expenditure

          // 4.2 Ratio of Revenue Income Vs Revenue Expenditure
          // 4.2.1 Revenue Income
          setFieldValue("form4Financial22", [
            res?.revenueData?.revenueIncome?.data,
          ]);
          setFieldValue(
            "form4Financial21Doc",
            res?.revenueData?.revenueIncome?.supportingDocuments || [
              {
                purpose: "",
                fileId: "",
                questionId: "4.1.1.1",
                previewUrl: "",
              },
            ]
          );

          // 4.2.2 Revenue Expenditure
          setFieldValue("form4Financial24", [
            res?.revenueData?.revenueExpenditure?.data,
          ]);
          setFieldValue(
            "form4Financial22Doc",
            res?.revenueData?.revenueExpenditure?.supportingDocuments || [
              {
                purpose: "",
                fileId: "",
                questionId: "4.1.1.2",
                previewUrl: "",
              },
            ]
          );
          setFieldValue("form4Financial26", [
            res?.revenueData?.fundGeneration?.data,
          ]);
          setFieldValue(
            "form4Financial26Doc",
            res?.revenueData?.fundGeneration?.supportingDocuments || [
              {
                purpose: "",
                fileId: "",
                questionId: "4.1.2.1",
                previewUrl: "",
              },
            ]
          );

          setFieldValue("form4Financial29", [
            res?.revenueData?.researchFundExpenditure?.data,
          ]);
          setFieldValue(
            "form4Financial29Doc",
            res?.revenueData?.researchFundExpenditure?.supportingDocuments || [
              {
                purpose: "",
                fileId: "",
                questionId: "4.1.3.1",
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

      {/* 4.2 Revenue Income vs Expenditure */}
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
                {"4.1.1 Ratio of Revenue Income Vs Revenue Expenditure"}
              </Typography>
              <HelpTooltip
                title={
                  "Supporting documents should be in the name of the applicant institution only"
                }
              />
            </Box>

            <Grid container direction="column" spacing={2}>
              {/* 4.1.1 Revenue Income */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {
                    "4.1.1.1 The revenue income from multiple sources like fees, R&D grants, salary grants, alumni contribution, consultancy, endowments, donations, scholarships, etc., (INR in lakhs)"
                  }
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form4Financial22.name}
                  value={form4Financial22.value}
                  option={[
                    "Total revenue income from multiple sources like fees, R&D grants, salary grants, alumni contribution, consultancy, endowments, donation, scholarships, etc",
                  ]}
                  label={"Financial Year"}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{"Supporting Document"}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Audited income and expenditure statement of the institution highlighting the revenue heads certified by CA/FO",
                          "Audit extracts of the same certified by CA for self-financing institutions",
                          "Audit extracts of the audited income and expenditure statement certified by head of the institution Government Institutions",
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
                        QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      nameFile={`form4Financial21Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial21Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial21Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                    />
                    {form4Financial21Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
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
                            QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form4Financial21Doc", "4.2.1")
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

              {/* 4.1.2 Revenue Income */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {
                    "4.1.1.2 The revenue expenditure on various heads like research funds, seed money , salaries, maintenance, administration, scholarships and assistance, electricity, transport, career guidance and skilling, employee benefits, extracurricular and cocurricular activities, etc., (INR in lakhs)"
                  }
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form4Financial24.name}
                  value={form4Financial24.value}
                  option={[
                    "Total revenue expenditure on various heads like research funds, seed money, Support for attending research conferences,   salaries, maintenance, administration, scholarships and assistance, electricity, transport, career guidance and skilling, employee benefits, extracurricular and co-curricular activities, etc.",
                  ]}
                  label={"Financial Year"}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{"Supporting Document"}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Audited income and expenditure statement of the institution highlighting the revenue heads certified by CA/FO",
                          "Audit extracts of the same certified by CA for self-financing institutions",
                          "Audit extracts of the audited income and expenditure statement certified by head of the institution Government Institutions",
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
                        QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      nameFile={`form4Financial22Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial22Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial22Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                    />
                    {form4Financial22Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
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
                            QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form4Financial22Doc", "4.2.2")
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

            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {
                  "4.1.2  Percentage of fund generated for research and seed money out of the total income "
                }
              </Typography>
              <HelpTooltip
                title={
                  "Supporting documents should be in the name of the applicant institution only"
                }
              />
            </Box>

            <Grid container direction="column" spacing={2}>
              {/* 4.1.1 Revenue Income */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {
                    "4.1.2.1 The revenue income from multiple sources like  research funds, seed money, Support for attending research conferences  "
                  }
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form4Financial26.name}
                  value={form4Financial26.value}
                  option={[
                    "Total revenue income from multiple sources like  research funds, seed money, Support for attending research conferences ",
                  ]}
                  label={"Financial Year"}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{"Supporting Document"}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Audited income and expenditure statement of the institution highlighting the revenue heads certified by CA/FO",
                          "Audit extracts of the same certified by CA for self-financing institutions",
                          "Audit extracts of the audited income and expenditure statement certified by head of the institution Government Institutions",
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
                        QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      nameFile={`form4Financial26Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial26Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial26Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                    />
                    {form4Financial26Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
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
                            QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form4Financial26Doc", "4.2.1")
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

            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {
                  "4.1.3. Percentage of Expenditure towards research and seed money out of the total expenditure "
                }
              </Typography>
              <HelpTooltip
                title={
                  "Supporting documents should be in the name of the applicant institution only"
                }
              />
            </Box>

            <Grid container direction="column" spacing={2}>
              {/* 4.1.1 Revenue Income */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {
                    "4.1.3.1 Total Expenditure towards like  research funds, seed money, Support for attending research conferences "
                  }
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form4Financial29.name}
                  value={form4Financial29.value}
                  option={[
                    "Total Expenditure towards like  research funds, seed money, Support for attending research conferences  ",
                  ]}
                  label={"Financial Year"}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{"Supporting Document"}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Audited income and expenditure statement of the institution highlighting the revenue heads certified by CA/FO",
                          "Audit extracts of the same certified by CA for self-financing institutions",
                          "Audit extracts of the audited income and expenditure statement certified by head of the institution Government Institutions",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form4Financial29Doc.value.map((item, idx) => (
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
                      nameFile={`form4Financial29Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial29Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial29Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                    />
                    {form4Financial29Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() => handleRemove("form4Financial29Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {idx === form4Financial29Doc.value.length - 1 &&
                      form4Financial29Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["4.1"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form4Financial29Doc", "4.2.1")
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

export default FinancialResourcesRSATC;
