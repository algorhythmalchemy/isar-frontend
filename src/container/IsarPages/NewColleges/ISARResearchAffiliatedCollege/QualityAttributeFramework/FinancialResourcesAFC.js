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

import { getFinancialResourcesManagement } from "../ISARAffiliateAPIServices";

import { useAuth } from "@/context/AuthContext";
import SupportingDocument from "@/components/InputFields/SuportingDocument";

const FinancialResourcesAFC = ({ setCountValue, onFormLoadComplete }) => {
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

  const [form4FinancialFundGenerated, errorForm4FinancialFundGenerated] =
    useField("form4FinancialFundGenerated");
  const [
    form4FinancialExpenditureResearch,
    errorForm4FinancialExpenditureResearch,
  ] = useField("form4FinancialExpenditureResearch");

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
  }, [InstId]);

  const fetchFinancialResources = () => {
    getFinancialResourcesManagement(InstId)
      .then((res) => {
        if (res) {
          setCountValue(1);

          onFormLoadComplete();

          setFieldValue("form4Financial2", [
            res?.revenueData?.revenueIncome?.data || {
              year1: "",
              year2: "",
              year3: "",
            },
          ]);

          setFieldValue(
            "form4Financial32Doc",
            res?.revenueData?.revenueIncome?.supportingDocuments.length == 0 ||
              res?.revenueData?.revenueIncome?.supportingDocuments == null
              ? [
                  {
                    purpose: "",
                    fileId: "",
                    questionId: "4.1.1",
                    previewUrl: "",
                  },
                ]
              : res?.revenueData?.revenueIncome?.supportingDocuments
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
            res?.revenueData?.revenueExpenditure?.supportingDocuments.length ==
              0 ||
              res?.revenueData?.revenueExpenditure?.supportingDocuments == null
              ? [
                  {
                    purpose: "",
                    fileId: "",
                    questionId: "4.1.2",
                    previewUrl: "",
                  },
                ]
              : res?.revenueData?.revenueExpenditure?.supportingDocuments
          );

          // Set 4.1.2 Percentage of fund generated (research & seed money)
          setFieldValue("form4FinancialFundGenerated", [
            res?.revenueData?.fundGenerated?.data || {
              year1: "",
              year2: "",
              year3: "",
            },
          ]);

          // Set 4.2.2 Percentage of Expenditure towards research
          setFieldValue("form4FinancialExpenditureResearch", [
            res?.revenueData?.expenditureResearch?.data || {
              year1: "",
              year2: "",
              year3: "",
            },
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
      {/* 4.1 Capital Income vs Expenditure */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("4.1 Ratio of Revenue Income Vs Revenue Expenditure")}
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
                    "4.1.1.1 The revenue income from multiple sources like fees, R&D grants, salary grants, alumni contribution, consultancy, endowments, donation, scholarships, etc. (INR in lakhs)"
                  )}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form4Financial2.name}
                  value={form4Financial2.value}
                  option={[
                    "Total revenue income from multiple sources like fees, R&D grants, salary grants, alumni contribution, consultancy, endowments, donation, scholarships, etc.",
                  ]}
                />
              </Grid>

              {/* 4.1.2 Expenditure */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.1.1.2 The revenue expenditure on various heads like research funds, seed money, salaries, maintenance, administration, scholarships and assistance, electricity, transport, career guidance and skilling, employee benefits, extracurricular and co-curricular activities, etc. (INR in lakhs)"
                  )}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form4Financial5.name}
                  value={form4Financial5.value}
                  option={[
                    "Total revenue expenditure on various heads like research funds, seed money, salaries, maintenance, administration, scholarships and assistance, electricity, transport, career guidance and skilling, employee benefits, extracurricular and co-curricular activities, etc.",
                  ]}
                />
              </Grid>

              {/* 4.1.2 Percentage of fund generated */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.1.2 Percentage of fund generated for research and seed money out of the total income"
                  )}
                </Typography>

                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.1.2.1 The revenue income from multiple sources like  research funds, seed money, Support for attending research conferences"
                  )}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form4FinancialFundGenerated.name}
                  value={form4FinancialFundGenerated.value}
                  option={[
                    "Total revenue income from multiple sources like research funds, seed money, Support for attending research conferences",
                  ]}
                />
              </Grid>

              {/* 4.2.2 Percentage of Expenditure */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.2.2. Percentage of Expenditure towards research and seed money out of the total expenditure"
                  )}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form4FinancialExpenditureResearch.name}
                  value={form4FinancialExpenditureResearch.value}
                  option={[
                    "Total Expenditure towards like research funds, seed money, Support for attending research conferences",
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default FinancialResourcesAFC;
