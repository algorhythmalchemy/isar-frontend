import React from "react";
import { useField } from "formik";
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
import { addDocument, removeDocument } from "@/store/isrQualitySlice";
import CloseIcon from "@mui/icons-material/Close";
import FincialYearField from "@/components/InputFields/FincialYearField";

export function FinancialResourcesForm() {
  const [curriculum1, meta1] = useField("curriculum1");
  const [curriculum2, meta2] = useField("curriculum2");
  const [curriculum2Doc, meta2D] = useField("curriculum2Doc");

  const [curriculum3, meta3] = useField("curriculum3");
  const [curriculum3Doc, meta3D] = useField("curriculum3Doc");

  const [curriculum41, meta41] = useField("curriculum41");
  const [curriculum42, meta42] = useField("curriculum42");
  const [curriculum43, meta43] = useField("curriculum43");
  const [curriculum44, meta44] = useField("curriculum44");
  const [curriculum4Doc, meta4D] = useField("curriculum4Doc");

  const [curriculum5, meta5] = useField("curriculum5");
  const [curriculum5Doc, meta5D] = useField("curriculum5Doc");

  const [curriculum6, meta6] = useField("curriculum6");
  const [curriculum6Doc, meta6D] = useField("curriculum6Doc");

  const [curriculum7, meta7] = useField("curriculum7");
  const [curriculum71, meta71] = useField("curriculum71");
  const [curriculum7Doc, meta7D] = useField("curriculum7Doc");

  const [curriculum8, meta8] = useField("curriculum8");
  const [curriculum81, meta81] = useField("curriculum81");
  const [curriculum82, meta82] = useField("curriculum82");
  const [curriculum83, meta83] = useField("curriculum83");
  const [curriculum84, meta84] = useField("curriculum84");

  const handleAdd = (field) => {
    dispatch(addDocument({ field: field }));
  };

  const handleRemove = (field, idx) => {
    dispatch(removeDocument({ field: field, index: idx }));
  };

  const dispatch = useDispatch();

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
                {" "}
                4.1 Ratio of Capital Income Vs Capital Expenditure
              </Typography>
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  4.1.1 The amount received towards Capital- Government grants,
                  management contributions, loans, endowments, etc. (INR in
                  lakhs)
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta1.touched && meta1.error)}
                >
                  <InputTextField
                    name={curriculum1.name}
                    value={curriculum1.value}
                    label={""}
                  />
                  {meta1.touched && meta1.error && (
                    <FormHelperText>{meta1.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  4.1.2 The expenditure on various infrastructure like academic
                  infrastructure, library, hostels, laboratory, equipments,
                  residence, amenities, payment of rentals (INR in lakhs).
                </Typography>
                <FincialYearField />
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip title="Upload your curriculum‐2 supporting docs here" />
                </Box>

                {curriculum4Doc.value.map((item, idx) => (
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
                      name={`curriculum4Doc[${idx}].fileItem`}
                      value={item.fileItem}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = curriculum4Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileItem: file } : d
                        );
                        dispatch(saveStep({ curriculum4Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = curriculum4Doc.value.map((d, i) =>
                          i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(saveStep({ curriculum4Doc: updated }));
                      }}
                    />

                    {/* 2. Always show a remove button for every item */}
                    {curriculum4Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("curriculum4Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    )}

                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === curriculum4Doc.value.length - 1 &&
                      curriculum4Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() => handleAdd("curriculum4Doc")}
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
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {" "}
                4.2 Ratio of Revenue Income Vs Revenue Expenditure
              </Typography>
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  4.2.1 The revenue income from multiple sources like fees, R&D
                  grants, salary grants, alumni contribution, consultancy,
                  endowments, donations, scholarships, etc., (INR in lakhs) (It
                  cannot be more than five digits)
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta1.touched && meta1.error)}
                >
                  <InputTextField
                    name={curriculum1.name}
                    value={curriculum1.value}
                    label={""}
                  />
                  {meta1.touched && meta1.error && (
                    <FormHelperText>{meta1.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  4.2.2 The revenue expenditure on various heads like salaries,
                  maintenance, administration, scholarships and assistance,
                  electricity, transport, career guidance and skilling, employee
                  benefits, extracurricular and co-curricular activities, etc.,
                  (INR in lakhs) (It cannot be more than five digits)
                </Typography>
                <FincialYearField />
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip title="Upload your curriculum‐2 supporting docs here" />
                </Box>

                {curriculum4Doc.value.map((item, idx) => (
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
                      name={`curriculum4Doc[${idx}].fileItem`}
                      value={item.fileItem}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = curriculum4Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileItem: file } : d
                        );
                        dispatch(saveStep({ curriculum4Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = curriculum4Doc.value.map((d, i) =>
                          i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(saveStep({ curriculum4Doc: updated }));
                      }}
                    />

                    {/* 2. Always show a remove button for every item */}
                    {curriculum4Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("curriculum4Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    )}

                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === curriculum4Doc.value.length - 1 &&
                      curriculum4Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() => handleAdd("curriculum4Doc")}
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

      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                4.3 Financial Sustainability and Controls
              </Typography>
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  Strategies for financial sustainability and Controls include:
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta2.touched && meta2.error)}
                >
                  <MultiSelectCheckboxField
                    name={curriculum2.name}
                    value={curriculum2.value}
                    options={[
                      "Funds kept for exigencies",
                      "Internal audits",
                      "External/statutory audit",
                    ]}
                  />
                  {meta2.touched && meta2.error && (
                    <FormHelperText>{meta2.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip title="Upload your curriculum‐2 supporting docs here" />
                </Box>

                {curriculum4Doc.value.map((item, idx) => (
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
                      name={`curriculum4Doc[${idx}].fileItem`}
                      value={item.fileItem}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = curriculum4Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileItem: file } : d
                        );
                        dispatch(saveStep({ curriculum4Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = curriculum4Doc.value.map((d, i) =>
                          i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(saveStep({ curriculum4Doc: updated }));
                      }}
                    />

                    {/* 2. Always show a remove button for every item */}
                    {curriculum4Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("curriculum4Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    )}

                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === curriculum4Doc.value.length - 1 &&
                      curriculum4Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() => handleAdd("curriculum4Doc")}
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
}
