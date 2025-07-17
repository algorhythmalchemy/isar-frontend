import React, { useEffect } from "react";
import { useField, useFormikContext } from "formik";
import {
  Grid,
  Typography,
  FormControl,
  FormHelperText,
  Card,
  CardContent,
  Paper,
  Box,
  TextField,
  IconButton,
} from "@mui/material";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import YesNoField from "@/components/InputFields/YesNoField";
import HelpTooltip from "@/components/InputFields/HelpTool";
import AutoFieldText from "@/components/InputFields/AutoFieldText";
import InputTextField from "@/components/InputFields/InputTextField";
import SuportingDocument from "@/components/InputFields/SuportingDocument";
import AddIcon from "@mui/icons-material/Add";
import { useDispatch } from "react-redux";
import FinancialYearField from "@/components/InputFields/FincialYearField";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { useAuth } from "@/context/AuthContext";
import { getFinancialResourcesManagement } from "../ISARAffiliateCollegeAPIServices";

const FinancialResourcesAC = () => {
  const { values, setFieldValue } = useFormikContext();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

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

  const [form4Financial2, errorForm4Financial2] = useField("form4Financial2");
  const [form4Financial32Doc, errorForm4Financial32Doc] = useField(
    "form4Financial32Doc"
  );

  const [form4Financial5, errorForm4Financial5] = useField("form4Financial5");
  const [form4Financial6Doc, errorForm4Financial6Doc] =
    useField("form4Financial6Doc");

  const fetchData = async () => {
    try {
      const res = await getFinancialResourcesManagement(InstId);
      setFieldValue("form4Financial2", [
        res?.capitalData?.capitalIncome?.data || {
          year1: "",
          year2: "",
          year3: "",
        },
      ]);

      setFieldValue(
        "form4Financial32Doc",
        res?.capitalData?.capitalIncome?.supportingDocuments.length == 0 ||
          res?.capitalData?.capitalIncome?.supportingDocuments == null
          ? [
              {
                purpose: "",
                fileId: "",
                questionId: "4.1.1",
                previewUrl: "",
              },
            ]
          : res?.capitalData?.capitalIncome?.supportingDocuments
      );

      setFieldValue("form4Financial5", [
        res?.capitalData?.capitalExpenditure?.data || {
          year1: "",
          year2: "",
          year3: "",
        },
      ]);

      setFieldValue(
        "form4Financial6Doc",
        res?.capitalData?.capitalExpenditure?.supportingDocuments.length == 0 ||
          res?.capitalData?.capitalExpenditure?.supportingDocuments == null
          ? [
              {
                purpose: "",
                fileId: "",
                questionId: "4.1.2",
                previewUrl: "",
              },
            ]
          : res?.capitalData?.capitalExpenditure?.supportingDocuments
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (InstId != undefined) {
      fetchData();
    }
  }, [InstId]);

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
                  name={form4Financial2.name}
                  value={form4Financial2.value}
                  option={[
                    "Total amount received towards Capital -Government grants, management contributions, loans, endowments, etc.",
                  ]}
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
                    <SuportingDocument
                      nameFile={`form4Financial32Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial32Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial32Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form4Financial32Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(saveStep({ form4Financial32Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form4Financial32Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(saveStep({ form4Financial32Doc: updated }));
                      }}
                    />

                    {form4Financial32Doc.value.length > 1 && (
                      <IconButton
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
                  name={form4Financial5.name}
                  value={form4Financial5.value}
                  option={[
                    "Total expenditure on infrastructure like academic infrastructure, library, hostels, laboratory, equipments, residences, amenities, payment of rentals",
                  ]}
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
                    <SuportingDocument
                      nameFile={`form4Financial6Doc[${idx}].fileId`}
                      namepreviewUrl={`form4Financial6Doc[${idx}].previewUrl`}
                      namePurpose={`form4Financial6Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form4Financial6Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(saveStep({ form4Financial6Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form4Financial6Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(saveStep({ form4Financial6Doc: updated }));
                      }}
                    />

                    {form4Financial6Doc.value.length > 1 && (
                      <IconButton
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
                          size="small"
                          onClick={() =>
                            handleAdd("form4Financial6Doc", "4.1.2")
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
    </Grid>
  );
};

export default FinancialResourcesAC;
