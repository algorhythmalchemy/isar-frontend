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
import AutoFieldText from "@/components/InputFields/AutoFieldText";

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
  const [form4Financial25, errorForm4Financial25] =
    useField("form4Financial25");
  const [form4Financial26, errorForm4Financial26] =
    useField("form4Financial26");
  const [form4Financial27, errorForm4Financial27] =
    useField("form4Financial27");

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
      updated.splice(idx, 1);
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

          setFieldValue("form4Financial22", [
            res?.revenueData?.revenueIncome?.data,
          ]);
          setFieldValue(
            "form4Financial21Doc",
            res?.revenueData?.revenueIncome?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "4.1.1", previewUrl: "" },
            ]
          );

          setFieldValue("form4Financial24", [
            res?.revenueData?.revenueExpenditure?.data,
          ]);
          setFieldValue(
            "form4Financial22Doc",
            res?.revenueData?.revenueExpenditure?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "4.1.2", previewUrl: "" },
            ]
          );
          setFieldValue("form4Financial27", [
            res?.revenueData?.multDisciplinary?.data,
          ]);
        } else {
          console.error("No data found");
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };

  return (
    <Grid container direction="column" spacing={3}>
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("4.1 Ratio of Revenue Income Vs Revenue Expenditure")}
              </Typography>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.1.1.1 The revenue income from multiple sources like fees, R&D grants, salary grants, alumni contribution, consultancy, endowments, donations, scholarships, etc., (INR in lakhs)"
                  )}
                </Typography>
              </Grid>

              <Grid item xs={12}>
                <FinancialYearField
                  name={form4Financial22.name}
                  value={form4Financial22.value}
                  option={[
                    "Total revenue income from multiple sources like fees, R&D grants, salary grants, alumni contribution, consultancy, endowments, donation, scholarships, etc",
                  ]}
                  label={t("Financial Year")}
                />
              </Grid>

              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.1.1.2 The revenue expenditure on various heads like salaries, maintenance, administration, scholarships and assistance, electricity, transport, career guidance and skilling, employee benefits, extracurricular and cocurricular activities, etc., (INR in lakhs)"
                  )}
                </Typography>
              </Grid>

              <Grid item xs={12}>
                <FinancialYearField
                  name={form4Financial24.name}
                  value={form4Financial24.value}
                  option={[
                    "Total revenue expenditure on various heads like salaries, maintenance, administration, scholarships and assistance, electricity, transport, career guidance and skilling, employee benefits, extracurricular and co-curricular activities, etc.",
                  ]}
                  label={t("Financial Year")}
                />
              </Grid>

              <Grid item xs={12}>
                <Typography variant="h6" sx={{ mt: 2 }}>
                  {t(
                    "4.1.2 Percentage of revenue income through multi-disciplinary programs and researches"
                  )}
                </Typography>
                <AutoFieldText
                  name={form4Financial25.name}
                  value={form4Financial25.value}
                />
              </Grid>

              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "4.1.2.1 Total revenue income through multi-disciplinary programs and researches during last three years"
                  )}
                </Typography>
              </Grid>

              <Grid item xs={12}>
                <FinancialYearField
                  name={form4Financial27.name}
                  value={form4Financial27.value}
                  option={[
                    "Total revenue income through multi-disciplinary programs and researches",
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
