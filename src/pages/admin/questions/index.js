import React, { useEffect, useState } from "react";
import {
  Container,
  Card,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Grid,
  TextField,
  Chip,
  Box,
  Button,
  Autocomplete,
  FormHelperText,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import SearchIcon from "@mui/icons-material/Search";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import SaveIcon from "@mui/icons-material/Save";
import ClearIcon from "@mui/icons-material/Clear";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import SelectDropdown from "@/components/SelectDropdown";
import InsertLinkIcon from "@mui/icons-material/InsertLink";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  getFilterDropdown,
  getQuestion,
  getSearchOptions,
  getSearchQuestion,
  toMappedTheQuestions,
} from "@/lib/axiosApiServices";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { useTranslation } from "react-i18next";

// Validation Schema
const validationSchema = Yup.object({
  instituteType: Yup.string().required("Institute Type is required"),
  variant: Yup.string().required("Variant is required"),
  section: Yup.string().required("Section is required"),
  selectedQue: Yup.object().nullable().required("Please select a question"),
  questionNumber: Yup.string()
    .matches(/^\d+$/, "Question number must be numeric")
    .required("Question Number is required"),
  score: Yup.number()
    .min(0, "Score must be a positive number")
    .required("Score is required"),
  selectedOptions: Yup.array()
    .min(1, "At least one option must be selected")
    .required("Options are required"),
  instruction: Yup.string().max(
    500,
    "Instruction must be less than 500 characters"
  ),
  toolTip: Yup.string().max(200, "Tooltip must be less than 200 characters"),
});

// Initial form values
const initialValues = {
  instituteType: "",
  variant: "",
  section: "",
  selectedParentQue: null,
  selectedQue: null,
  questionNumber: "",
  score: "",
  selectedOptions: [],
  instruction: "",
  toolTip: "",
};

export default function Questions() {
  const { t } = useTranslation();
  const { notify } = useNotifier();

  // Search states
  const [searchQuestionInput, setSearchQuestionInput] = useState("");
  const [searchOptionsInput, setSearchOptionsInput] = useState("");
  const [questionsList, setQuestionsList] = useState([]);
  const [optionsList, setOptionsList] = useState([]);

  // Filter and data states
  const [filterOptions, setFilterOptions] = useState({
    instituteTypes: [],
    variants: [],
    sections: [],
  });
  const [fetchedQuestions, setFetchedQuestions] = useState([]);
  const [loadingQuestions, setLoadingQuestions] = useState(false);
  const [loading, setLoading] = useState(false);

  // Initialize Formik
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        const payload = {
          instituteTypeId: Number(values.instituteType),
          variantId: Number(values.variant),
          sectionId: Number(values.section),
          parentQuestion: values.selectedParentQue?.id || null,
          questionId: values.selectedQue?.id || null,
          questionNumber: values.questionNumber,
          questionTypeId: 1,
          score: values.score,
          options: values.selectedOptions.map((option) =>
            typeof option === "string" ? option : option.id
          ),
          instruction: values.instruction,
          toolTip: values.toolTip,
        };

        const response = await toMappedTheQuestions(payload);

        if (response) {
          notify({
            message: response || "Submitted Successfully",
            variant: "success",
            anchorOrigin: {
              vertical: "top",
              horizontal: "right",
            },
          });
          resetForm();
          // Clear search inputs
          setSearchQuestionInput("");
          setSearchOptionsInput("");
        } else {
          throw new Error("Failed to map question.");
        }
      } catch (error) {
        console.error("Error mapping question:", error);
        notify({
          message: "Something went wrong while mapping the question.",
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
      } finally {
        setSubmitting(false);
      }
    },
  });

  // Helper functions for form field handling
  const getFieldProps = (fieldName) => ({
    name: fieldName,
    value: formik.values[fieldName],
    onChange: formik.handleChange,
    onBlur: formik.handleBlur,
    error: formik.touched[fieldName] && Boolean(formik.errors[fieldName]),
    helperText: formik.touched[fieldName] && formik.errors[fieldName],
  });

  const handleClearForm = () => {
    formik.resetForm();
    setSearchQuestionInput("");
    setSearchOptionsInput("");
  };

  useEffect(() => {
    setLoading(true);
    getFilterDropdown()
      .then((data) => {
        if (data) {
          setFilterOptions(data);
        }
      })
      .catch((error) => {
        console.error("Error fetching filters:", error);
      })
      .finally(() => setLoading(false));
  }, []);

  // Fetch search questions dynamically
  useEffect(() => {
    if (!searchQuestionInput) return;
    getSearchQuestion(searchQuestionInput)
      .then((data) => setQuestionsList(data || []))
      .catch((err) => console.error("Error fetching search questions:", err));
  }, [searchQuestionInput]);

  // Fetch search options dynamically
  useEffect(() => {
    if (!searchOptionsInput) return;
    getSearchOptions(searchOptionsInput)
      .then((data) => setOptionsList(data || []))
      .catch((err) => console.error("Error fetching search options:", err));
  }, [searchOptionsInput]);

  useEffect(() => {
    if (!formik.values.variant || !formik.values.section) return;

    setLoadingQuestions(true);

    getQuestion(formik.values.variant, formik.values.section)
      .then((data) => setFetchedQuestions(data || []))
      .catch((err) => console.error("Error fetching questions:", err))
      .finally(() => setLoadingQuestions(false));
  }, [formik.values.variant, formik.values.section]);

  return (
    <Container maxWidth="xl" sx={{ py: 1 }}>
      <Card sx={{ p: 3, borderRadius: 2, boxShadow: 3 }}>
        {/* Header */}
        <Box display="flex" alignItems="center" mb={3}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              bgcolor: "primary.main",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontWeight: "bold",
              mr: 2,
              mt: 1,
            }}
          >
            <QuestionMarkIcon />
          </Box>
          <Typography variant="h5">
            <strong>{t("Question Mapping System")}</strong>
          </Typography>
        </Box>

        <form onSubmit={formik.handleSubmit}>
          {/* Filters Section */}
          <Accordion defaultExpanded>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography
                gutterBottom
                variant="h6"
                sx={{ display: "flex", alignItems: "center" }}
              >
                <FilterAltIcon sx={{ mr: 1 }} />
                <strong>{t("Filters")}</strong>
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              {loading ? (
                <Typography>{t("Loading filters...")}</Typography>
              ) : (
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <SelectDropdown
                      fullWidth
                      // required
                      name="instituteType"
                      label={t("Institute Type")}
                      value={formik.values.instituteType}
                      onChange={(e) =>
                        formik.setFieldValue("instituteType", e.target.value)
                      }
                      onBlur={formik.handleBlur}
                      options={filterOptions.instituteTypes.map((i) => ({
                        label: i.instituteType,
                        value: i.id,
                      }))}
                      error={
                        formik.touched.instituteType &&
                        Boolean(formik.errors.instituteType)
                      }
                    />
                    {formik.touched.instituteType &&
                      formik.errors.instituteType && (
                        <FormHelperText error sx={{ ml: 2 }}>
                          {formik.errors.instituteType}
                        </FormHelperText>
                      )}
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <SelectDropdown
                      fullWidth
                      // required
                      name="variant"
                      label={t("Variant")}
                      value={formik.values.variant}
                      onChange={(e) =>
                        formik.setFieldValue("variant", e.target.value)
                      }
                      onBlur={formik.handleBlur}
                      options={filterOptions.variants.map((v) => ({
                        label: v.name,
                        value: v.id,
                      }))}
                      error={
                        formik.touched.variant && Boolean(formik.errors.variant)
                      }
                    />
                    {formik.touched.variant && formik.errors.variant && (
                      <FormHelperText error sx={{ ml: 2 }}>
                        {formik.errors.variant}
                      </FormHelperText>
                    )}
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <SelectDropdown
                      fullWidth
                      // required
                      name="section"
                      label={t("Section")}
                      value={formik.values.section}
                      onChange={(e) =>
                        formik.setFieldValue("section", e.target.value)
                      }
                      onBlur={formik.handleBlur}
                      options={filterOptions.sections.map((s) => ({
                        label: s.sectionName,
                        value: s.sectionId,
                      }))}
                      error={
                        formik.touched.section && Boolean(formik.errors.section)
                      }
                    />
                    {formik.touched.section && formik.errors.section && (
                      <FormHelperText error sx={{ ml: 2 }}>
                        {formik.errors.section}
                      </FormHelperText>
                    )}
                  </Grid>
                </Grid>
              )}
            </AccordionDetails>
          </Accordion>

          {/* Search Questions Section */}
          <Accordion defaultExpanded>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography
                gutterBottom
                variant="h6"
                sx={{ display: "flex", alignItems: "center" }}
              >
                <SearchIcon sx={{ mr: 1 }} />
                <strong>{t("Search Questions")}</strong>
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Autocomplete
                    fullWidth
                    options={filterOptions.sections.map((s) => ({
                      label: s.sectionName,
                      id: s.sectionId,
                    }))}
                    value={formik.values.selectedParentQue}
                    onChange={(_, newValue) =>
                      formik.setFieldValue(
                        "selectedParentQue",
                        newValue || null
                      )
                    }
                    onBlur={() =>
                      formik.setFieldTouched("selectedParentQue", true)
                    }
                    getOptionLabel={(option) => option?.label || ""}
                    isOptionEqualToValue={(option, value) =>
                      option.id === value.id
                    }
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={t("Search Parent Options")}
                      />
                    )}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Autocomplete
                    fullWidth
                    options={questionsList}
                    value={formik.values.selectedQue}
                    onInputChange={(_, value) => setSearchQuestionInput(value)}
                    onChange={(_, newValue) => {
                      formik.setFieldValue("selectedQue", newValue || null);
                    }}
                    onBlur={() => formik.setFieldTouched("selectedQue", true)}
                    getOptionLabel={(option) =>
                      typeof option === "string" ? option : option.text
                    }
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={t("Search Questions")}
                        error={
                          formik.touched.selectedQue &&
                          Boolean(formik.errors.selectedQue)
                        }
                        helperText={
                          formik.touched.selectedQue &&
                          formik.errors.selectedQue
                        }
                      />
                    )}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Autocomplete
                    multiple
                    fullWidth
                    options={optionsList}
                    value={formik.values.selectedOptions}
                    onInputChange={(_, value) => setSearchOptionsInput(value)}
                    onChange={(_, newValue) =>
                      formik.setFieldValue("selectedOptions", newValue)
                    }
                    onBlur={() =>
                      formik.setFieldTouched("selectedOptions", true)
                    }
                    getOptionLabel={(option) =>
                      typeof option === "string" ? option : option.text
                    }
                    isOptionEqualToValue={(option, value) =>
                      option.id === value.id
                    }
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={t("Search Options")}
                        error={
                          formik.touched.selectedOptions &&
                          Boolean(formik.errors.selectedOptions)
                        }
                        helperText={
                          formik.touched.selectedOptions &&
                          formik.errors.selectedOptions
                        }
                      />
                    )}
                  />
                </Grid>
              </Grid>
            </AccordionDetails>
          </Accordion>

          {/* Map Question Section */}
          <Accordion defaultExpanded>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography
                gutterBottom
                variant="h6"
                sx={{ display: "flex", alignItems: "center" }}
              >
                <InsertLinkIcon sx={{ mr: 1 }} />
                <strong>{t("Map Question")}</strong>
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Grid container spacing={2} mb={2}>
                    <Grid size={{ xs: 12, md: 6 }}>
                      <TextField
                        fullWidth
                        label={t("Selected Parent Questions")}
                        value={formik.values.selectedParentQue?.label || ""}
                        onChange={(e) =>
                          formik.setFieldValue("selectedParentQue", {
                            ...formik.values.selectedParentQue,
                            label: e.target.value,
                          })
                        }
                        disabled
                      />
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                      <TextField
                        fullWidth
                        label={t("Selected Question")}
                        value={formik.values.selectedQue?.text || ""}
                        disabled
                      />
                    </Grid>
                    <Grid size={{ xs: 12, md: 3 }}>
                      <TextField
                        fullWidth
                        label={t("Question Number")}
                        {...getFieldProps("questionNumber")}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, md: 3 }}>
                      <TextField
                        fullWidth
                        type="number"
                        label={t("Score")}
                        {...getFieldProps("score")}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, md: 3 }}>
                      <TextField
                        fullWidth
                        label={t("Instruction")}
                        placeholder={t("Enter instruction text here")}
                        {...getFieldProps("instruction")}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, md: 3 }}>
                      <TextField
                        fullWidth
                        label={t("Tooltip")}
                        placeholder={t("Enter tooltip text here")}
                        {...getFieldProps("toolTip")}
                      />
                    </Grid>
                  </Grid>

                  <Typography variant="subtitle2" gutterBottom>
                    {t("Selected Options")}
                  </Typography>
                  <Box display="flex" gap={1} flexWrap="wrap" mb={2}>
                    {formik.values.selectedOptions.map((chip, index) => (
                      <Chip
                        key={index}
                        label={typeof chip === "string" ? chip : chip.text}
                        onDelete={() => {
                          const newOptions =
                            formik.values.selectedOptions.filter(
                              (_, i) => i !== index
                            );
                          formik.setFieldValue("selectedOptions", newOptions);
                        }}
                        color={
                          (typeof chip === "string" ? chip : chip.text) ===
                          "Yes"
                            ? "primary"
                            : "default"
                        }
                        variant={
                          (typeof chip === "string" ? chip : chip.text) ===
                          "Yes"
                            ? "filled"
                            : "outlined"
                        }
                      />
                    ))}
                  </Box>
                  {formik.touched.selectedOptions &&
                    formik.errors.selectedOptions && (
                      <FormHelperText error sx={{ ml: 1 }}>
                        {formik.errors.selectedOptions}
                      </FormHelperText>
                    )}
                </Grid>
              </Grid>

              {/* Buttons */}
              <Box mt={2} display="flex" gap={2}>
                <Button
                  sx={{ textTransform: "capitalize" }}
                  variant="contained"
                  color="success"
                  startIcon={<SaveIcon />}
                  type="submit"
                  disabled={formik.isSubmitting}
                >
                  {formik.isSubmitting ? t("Mapping...") : t("Map Question")}
                </Button>
                <Button
                  sx={{ textTransform: "capitalize" }}
                  variant="outlined"
                  startIcon={<ClearIcon />}
                  onClick={handleClearForm}
                  disabled={formik.isSubmitting}
                >
                  {t("Clear Form")}
                </Button>
              </Box>
            </AccordionDetails>
          </Accordion>
        </form>
      </Card>
    </Container>
  );
}
