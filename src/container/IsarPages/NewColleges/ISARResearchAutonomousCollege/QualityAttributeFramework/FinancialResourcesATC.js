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

import { getFinancialResourcesManagement } from "../ISARAutonomousAPIServices";

import { useAuth } from "@/context/AuthContext";
import SupportingDocument from "@/components/InputFields/SuportingDocument";

const FinancialResourcesATC = ({ setCountValue, onFormLoadComplete }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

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

  const [form4Financial412, errorForm4Financial412] = useField("form4Financial412");
  const [form4Financial413, errorForm4Financial413] = useField("form4Financial413");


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

          // 4.1 Ratio of Capital Income Vs Capital Expenditure

          // 4.1.1 Revenue Income
          setFieldValue("form4Financial22", [
            res?.revenueData?.revenueIncome?.data,
          ]);
          setFieldValue(
            "form4Financial21Doc",
            res?.revenueData?.revenueIncome?.supportingDocuments || [
              {
                purpose: "",
                fileId: "",
                questionId: "4.1.1",
                previewUrl: "",
              },
            ]
          );

          // 4.1.1.2 Revenue Expenditure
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

          // 4.1.2 New Metric
          setFieldValue("form4Financial412", [
            res?.revenueData?.researchFundGenerated?.data,
          ]);

          // 4.1.3 New Metric
          setFieldValue("form4Financial413", [
            res?.revenueData?.revenuePercentExpenditure?.data,
          ]);

        } else {
          console.error("No data found");
        }
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => { });
  };

  return (
    <Grid container direction="column" spacing={3}>
      {/* 4.1 Revenue Income vs Expenditure */}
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
                  "Supporting documents should be in the name of the applicant institution only"
                )}
              />
            </Box>

            <Grid container direction="column" spacing={2}>
              {/* 4.1.1 Revenue Income */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.1.1.1 The revenue income from multiple sources like fees, R&D grants, salary grants, alumni contribution, consultancy, endowments, donations, scholarships, etc. (INR in lakhs)"
                  )}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form4Financial22.name}
                  value={form4Financial22.value}
                  option={[
                    "Total revenue income from multiple sources like fees, R&D grants, salary grants, alumni contribution, consultancy, endowments, donation, scholarships, etc",
                  ]}
                  label={t("Financial Year")}
                />
              </Grid>

              {/* 4.1.1.2 Revenue Expenditure */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.1.1.2 The revenue expenditure on various heads like research funds, seed money, salaries, maintenance, administration, scholarships and assistance, electricity, transport, career guidance and skilling, employee benefits, extracurricular and co-curricular activities, etc. (INR in lakhs)"
                  )}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form4Financial24.name}
                  value={form4Financial24.value}
                  option={[
                    "Total revenue expenditure on various heads like research funds, seed money, Support for attending research conferences, salaries, maintenance, administration, scholarships and assistance, electricity, transport, career guidance and skilling, employee benefits, extracurricular and co-curricular activities, etc.",
                  ]}
                  label={t("Financial Year")}
                />
              </Grid>

              {/* 4.1.2 Percentage of fund generated for research */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.1.2 Percentage of fund generated for research and seed money out of the total income"
                  )}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form4Financial412.name}
                  value={form4Financial412.value}
                  option={[
                    "The revenue income from multiple sources like research funds, seed money, Support for attending research conferences",
                  ]}
                  label={t("Financial Year")}
                />
              </Grid>

              {/* 4.1.3 Percentage of Expenditure towards research */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.1.3. Percentage of Expenditure towards research and seed money out of the total expenditure"
                  )}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form4Financial413.name}
                  value={form4Financial413.value}
                  option={[
                    "Total Expenditure towards like research funds, seed money, Support for attending research conferences",
                  ]}
                  label={t("Financial Year")}
                />
              </Grid>

            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default FinancialResourcesATC;
