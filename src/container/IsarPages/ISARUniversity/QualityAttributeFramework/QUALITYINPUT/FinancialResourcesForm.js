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
import SuportingDocument from "@/components/InputFields/SuportingDocument";

import { getFinancialResourcesManagement } from "../../ISARUniversityAPIServices";

import { useAuth } from "@/context/AuthContext";

export default function FinancialResourcesForm({ setCountValue }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [form1Financial1, metaF1] = useField("form1Financial1");
  const [form1Financial12, metaF12] = useField("form1Financial12");
  const [form1Financial13, metaF13] = useField("form1Financial13");
  const [form1Financial14, metaF14] = useField("form1Financial14");
  const [form1Financial12Doc, metaF1D] = useField("form1Financial12Doc");
  const [form1Financial14Doc, meta14D] = useField("form1Financial14Doc");

  const [form1Financial2, metaF2] = useField("form1Financial2");
  const [form1Financial22, metaF22] = useField("form1Financial22");
  const [form1Financial23, metaF23] = useField("form1Financial23");
  const [form1Financial24, metaF24] = useField("form1Financial24");
  const [form1Financial21Doc, metaF2D] = useField("form1Financial21Doc");
  const [form1Financial22Doc, metaF22D] = useField("form1Financial22Doc");

  const [form1Financial3, erorform1Financial3] = useField("form1Financial3");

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

  const fetchFinancialResources = async () => {
    try {
      const res = await getFinancialResourcesManagement(InstId);
      setFieldValue("form1Financial12", [
        res?.capitalData?.capitalIncome?.data,
      ]);

      setFieldValue(
        "form1Financial12Doc",
        res?.capitalData?.capitalIncome?.supportingDocuments || [
          {
            purpose: "",
            fileId: "",
            questionId: "4.1.1",
            previewUrl: "",
          },
        ]
      );

      setFieldValue("form1Financial14", [
        res?.capitalData?.capitalExpenditure?.data,
      ]);

      setFieldValue(
        "form1Financial14Doc",
        res?.capitalData?.capitalExpenditure?.supportingDocuments || [
          {
            purpose: "",
            fileId: "",
            questionId: "4.1.2",
            previewUrl: "",
          },
        ]
      );

      setFieldValue("form1Financial22", [
        res?.revenueData?.revenueIncome?.data,
      ]);

      setFieldValue(
        "form1Financial21Doc",
        res?.revenueData?.revenueIncome?.supportingDocuments || [
          {
            purpose: "",
            fileId: "",
            questionId: "4.2.1",
            previewUrl: "",
          },
        ]
      );

      setFieldValue("form1Financial24", [
        res?.revenueData?.revenueExpenditure?.data,
      ]);

      setFieldValue(
        "form1Financial22Doc",
        res?.revenueData?.revenueExpenditure?.supportingDocuments || [
          {
            purpose: "",
            fileId: "",
            questionId: "4.2.2",
            previewUrl: "",
          },
        ]
      );

      setFieldValue(
        "form1Financial3",
        res?.financialSustainabilityControls?.supportingDocuments.map(
          (item) => ({
            optionId: item?.optionId,
            documents: item,
          })
        ) || []
      );
      setCountValue(3);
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
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                4.1 Ratio of Capital Income Vs Capital Expenditure
              </Typography>
              <HelpTooltip title="Amount to be mentioned in Lakhs Example: Rs.50,000/- is to be mentioned as Rs.0.5/- Lakh" />
            </Box>

            <Grid container direction="column" spacing={2}>
              {/* 4.1.1 Income */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  4.1.1 The amount received towards Capital- Government grants,
                  management contributions, loans, endowments, etc. (INR in
                  lakhs)
                </Typography>
                {/* <FormControl
                  component="fieldset"
                  error={Boolean(metaF1.touched && metaF1.error)}
                >
                  <InputTextField
                    name={form1Financial1.name}
                    value={form1Financial1.value}
                    label=""
                  />
                  {metaF1.touched && metaF1.error && (
                    <FormHelperText>{metaF1.error}</FormHelperText>
                  )}
                </FormControl> */}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form1Financial12.name}
                  value={form1Financial12.value}
                  option={[
                    "Total amount received towards Capital -Government grants, management contributions, loans, endowments, etc.",
                  ]}
                  label="Financial Year"
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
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

                {form1Financial12Doc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SuportingDocument
                      nameFile={`form1Financial12Doc[${idx}].fileId`}
                      namepreviewUrl={`form1Financial12Doc[${idx}].previewUrl`}
                      namePurpose={`form1Financial12Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form1Financial12Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(saveStep({ form1Financial12Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form1Financial12Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(saveStep({ form1Financial12Doc: updated }));
                      }}
                    />

                    {form1Financial12Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("form1Financial12Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form1Financial12Doc.value.length - 1 &&
                      form1Financial12Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleAdd("form1Financial12Doc", "4.1.1")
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
                  4.1.2 The expenditure on various infrastructure like academic
                  infrastructure, library, hostels, laboratory, equipments,
                  residence, amenities, payment of rentals (INR in lakhs)
                </Typography>
                {/* <FormControl
                  component="fieldset"
                  error={Boolean(metaF13.touched && metaF13.error)}
                >
                  <InputTextField
                    name={form1Financial13.name}
                    value={form1Financial13.value}
                    label=""
                  />
                  {metaF13.touched && metaF13.error && (
                    <FormHelperText>{metaF13.error}</FormHelperText>
                  )}
                </FormControl> */}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form1Financial14.name}
                  value={form1Financial14.value}
                  option={[
                    "Total expenditure on infrastructure like academic infrastructure, library, hostels, laboratory, equipments, residences, amenities, payment of rentals",
                  ]}
                  label="Financial Year"
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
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

                {form1Financial14Doc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SuportingDocument
                      nameFile={`form1Financial14Doc[${idx}].fileId`}
                      namepreviewUrl={`form1Financial14Doc[${idx}].previewUrl`}
                      namePurpose={`form1Financial14Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form1Financial14Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(saveStep({ form1Financial14Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form1Financial14Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(saveStep({ form1Financial14Doc: updated }));
                      }}
                    />

                    {form1Financial14Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("form1Financial14Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form1Financial14Doc.value.length - 1 &&
                      form1Financial14Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleAdd("form1Financial14Doc", "4.1.2")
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

      {/* 4.2 Revenue Income vs Expenditure */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                4.2 Ratio of Revenue Income Vs Revenue Expenditure
              </Typography>
              {/* <HelpTooltip title="Year of graduation of latest Batch" /> */}
            </Box>

            <Grid container direction="column" spacing={2}>
              {/* 4.2.1 Revenue Income */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  4.2.1 The revenue income from multiple sources like fees, R&D
                  grants, salary grants, alumni contribution, consultancy,
                  endowments, donations, scholarships, etc., (INR in lakhs)
                </Typography>
                {/* <FormControl
                  component="fieldset"
                  error={Boolean(metaF2.touched && metaF2.error)}
                >
                  <InputTextField
                    name={form1Financial2.name}
                    value={form1Financial2.value}
                    label=""
                  />
                  {metaF2.touched && metaF2.error && (
                    <FormHelperText>{metaF2.error}</FormHelperText>
                  )}
                </FormControl> */}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form1Financial22.name}
                  value={form1Financial22.value}
                  option={[
                    "Total revenue income from multiple sources like fees, R&D grants, salary grants, alumni contribution, consultancy, endowments, donation, scholarships, etc",
                  ]}
                  label="Financial Year"
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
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

                {form1Financial21Doc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SuportingDocument
                      nameFile={`form1Financial21Doc[${idx}].fileId`}
                      namepreviewUrl={`form1Financial21Doc[${idx}].previewUrl`}
                      namePurpose={`form1Financial21Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form1Financial21Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(saveStep({ form1Financial21Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form1Financial21Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(saveStep({ form1Financial21Doc: updated }));
                      }}
                    />

                    {form1Financial21Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("form1Financial21Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form1Financial21Doc.value.length - 1 &&
                      form1Financial21Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleAdd("form1Financial21Doc", "4.2.1")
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
                  4.2.2 The revenue expenditure on various heads like salaries,
                  maintenance, administration, scholarships and assistance,
                  electricity, transport, career guidance and skilling, employee
                  benefits, extracurricular and cocurricular activities, etc.,
                  (INR in lakhs)
                </Typography>
                {/* <FormControl
                  component="fieldset"
                  error={Boolean(metaF2.touched && metaF2.error)}
                >
                  <InputTextField
                    name={form1Financial2.name}
                    value={form1Financial2.value}
                    label=""
                  />
                  {metaF2.touched && metaF2.error && (
                    <FormHelperText>{metaF2.error}</FormHelperText>
                  )}
                </FormControl> */}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form1Financial24.name}
                  value={form1Financial24.value}
                  option={[
                    "Total revenue expenditure on various heads like salaries, maintenance, administration, scholarships and assistance, electricity, transport, career guidance and skilling, employee benefits, extracurricular and co-curricular activities, etc.",
                  ]}
                  label="Financial Year"
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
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

                {form1Financial22Doc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SuportingDocument
                      nameFile={`form1Financial22Doc[${idx}].fileId`}
                      namepreviewUrl={`form1Financial22Doc[${idx}].previewUrl`}
                      namePurpose={`form1Financial22Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form1Financial22Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(saveStep({ form1Financial22Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form1Financial22Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(saveStep({ form1Financial22Doc: updated }));
                      }}
                    />

                    {form1Financial22Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("form1Financial22Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form1Financial22Doc.value.length - 1 &&
                      form1Financial22Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleAdd("form1Financial22Doc", "4.2.2")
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

      {/* 4.3 Financial Sustainability & Controls */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                4.3 Financial Sustainability and Controls
              </Typography>
              {/* <HelpTooltip title="Year of graduation of latest Batch" /> */}
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  Strategies for financial sustainability and Controls include:
                </Typography>
                <MultiSelectCheckboxField
                  name="form1Financial3"
                  value={form1Financial3.value}
                  options={[
                    "Funds kept for exigencies",
                    "Internal audits",
                    "External/statutory audit",
                  ]}
                />
              </Grid>
              {/* you can reuse the supporting‐doc block if 4.3 needs docs, mapping form1Financial3Doc */}
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
