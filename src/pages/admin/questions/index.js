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
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import SearchIcon from "@mui/icons-material/Search";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import SaveIcon from "@mui/icons-material/Save";
import ClearIcon from "@mui/icons-material/Clear";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import SelectDropdown from "@/components/SelectDropdown";
import InsertLinkIcon from "@mui/icons-material/InsertLink";
import {
  getFilterDropdown,
  getQuestion,
  getSearchOptions,
  getSearchQuestion,
  toMappedTheQuestions,
} from "@/lib/axiosApiServices";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { useTranslation } from "react-i18next";
export default function Questions() {
  const { t } = useTranslation();
  const { notify } = useNotifier();
  const [instituteType, setInstituteType] = useState("");
  const [variant, setVariant] = useState("");
  const [section, setSection] = useState("");

  const [searchParentOptions, setSearchParentOptions] = useState("");
  const [searchQuestions, setSearchQuestions] = useState(null);
  const [searchQuestionInput, setSearchQuestionInput] = useState(""); // track input
  const [searchOptionsInput, setSearchOptionsInput] = useState(""); // track input
  const [searchOptions, setSearchOptions] = useState([]);

  const [selectedParentQue, setSelectedParentQue] = useState("");
  const [selectedQue, setSelectedQue] = useState("");
  const [selectedOptions, setSelectedOptions] = useState([]);

  const [questionNumber, setQuestionNumber] = useState("");
  const [score, setScore] = useState("");
  const [chips, setChips] = useState([]);
  const [instruction, setInstruction] = useState("");
  const [toolTip, setToolTip] = useState("");

  const [filterOptions, setFilterOptions] = useState({
    instituteTypes: [],
    variants: [],
    sections: [],
  });
  const [questionsList, setQuestionsList] = useState([]);
  const [optionsList, setOptionsList] = useState([]);
  const [fetchedQuestions, setFetchedQuestions] = useState([]);
  const [loadingQuestions, setLoadingQuestions] = useState(false);
  const [loading, setLoading] = useState(false);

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
    if (!variant || !section) return;

    setLoadingQuestions(true);

    getQuestion(variant, section)
      .then((data) => setFetchedQuestions(data || []))
      .catch((err) => console.error("Error fetching questions:", err))
      .finally(() => setLoadingQuestions(false));
  }, [variant, section]);

  const removeChip = (chipToDelete) => {
    setChips((prev) => prev.filter((chip) => chip !== chipToDelete));
  };

  const mapQuestion = () => {
    if (!instituteType || !variant || !section || !selectedQue) {
      alert("Please fill all required fields.");
      return;
    }

    const payload = {
      instituteTypeId: Number(instituteType),
      variantId: Number(variant),
      sectionId: Number(section),
      parentQuestion: selectedParentQue?.id || null,
      questionId: selectedQue?.id || null,
      questionNumber: questionNumber || "",
      questionTypeId: 1,
      score: score || "",
      options: chips.map((chip) => (typeof chip === "string" ? chip : chip.id)),
      instruction: instruction || "",
      toolTip: toolTip || "",
    };

    toMappedTheQuestions(payload)
      .then((response) => {
        if (response) {
          notify({
            message: response || "Submitted Successfully",
            variant: "success",
            anchorOrigin: {
              vertical: "top",
              horizontal: "right",
            },
          });
          clearForm();
        } else {
          alert("Failed to map question.");
        }
      })
      .catch((error) => {
        console.error("Error mapping question:", error);
        alert("Something went wrong while mapping the question.");
      });
  };

  const clearForm = () => {
    setInstituteType("");
    setVariant("");
    setSection("");
    setSearchQuestions(null);
    setSearchOptionsInput("");
    setSearchParentOptions("");
    setSelectedParentQue("");
    setSelectedQue(null);
    setQuestionNumber("");
    setScore("");
    setChips([]);
    setInstruction("");
    setToolTip("");
  };
  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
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
                    required
                    name="Institute Type"
                    value={instituteType}
                    label={t("Institute Type")}
                    onChange={(e) => setInstituteType(e.target.value)}
                    options={filterOptions.instituteTypes.map((i) => ({
                      label: i.instituteType,
                      value: i.id,
                    }))}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <SelectDropdown
                    fullWidth
                    required
                    name="Variant"
                    value={variant}
                    label={t("Variant")}
                    onChange={(e) => setVariant(e.target.value)}
                    options={filterOptions.variants.map((v) => ({
                      label: v.name,
                      value: v.id,
                    }))}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <SelectDropdown
                    fullWidth
                    required
                    name="select section"
                    value={section}
                    label={t("Section")}
                    onChange={(e) => setSection(e.target.value)}
                    options={filterOptions.sections.map((s) => ({
                      label: s.sectionName,
                      value: s.sectionId,
                    }))}
                  />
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
                  value={selectedParentQue}
                  onChange={(_e, newValue) =>
                    setSelectedParentQue(newValue || null)
                  }
                  getOptionLabel={(option) => option?.label || ""}
                  isOptionEqualToValue={(option, value) =>
                    option.id === value.id
                  }
                  renderInput={(params) => (
                    <TextField {...params} label={t("Search Parent Options")} />
                  )}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <Autocomplete
                  fullWidth
                  options={questionsList}
                  value={searchQuestions}
                  onInputChange={(_e, value) => setSearchQuestionInput(value)}
                  onChange={(_e, newValue) => {
                    setSearchQuestions(newValue || null);
                    setSelectedQue(newValue || null);
                  }}
                  getOptionLabel={(option) =>
                    typeof option === "string" ? option : option.text
                  }
                  renderInput={(params) => (
                    <TextField {...params} label={t("Search Questions")} />
                  )}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <Autocomplete
                  multiple
                  fullWidth
                  options={optionsList}
                  value={chips} // directly bind chips here
                  onInputChange={(_e, value) => setSearchOptionsInput(value)}
                  onChange={(_e, newValue) => setChips(newValue)} // update chips
                  getOptionLabel={(option) =>
                    typeof option === "string" ? option : option.text
                  }
                  isOptionEqualToValue={(option, value) =>
                    option.id === value.id
                  }
                  renderInput={(params) => (
                    <TextField {...params} label={t("Search Options")} />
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
              {/* Left */}
              <Grid item xs={12} md={6}>
                <Grid container spacing={2} mb={2}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label={t("Selected Parent Questions")}
                      value={selectedParentQue?.label || ""}
                      onChange={(e) =>
                        setSelectedParentQue((prev) => ({
                          ...prev,
                          label: e.target.value,
                        }))
                      }
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label={t("Selected Question")}
                      value={selectedQue?.text || ""}
                      onChange={(e) =>
                        setSelectedQue((prev) => ({
                          ...prev,
                          text: e.target.value,
                        }))
                      }
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 3 }}>
                    <TextField
                      fullWidth
                      label={t("Question Number")}
                      value={questionNumber}
                      onChange={(e) => setQuestionNumber(e.target.value)}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 3 }}>
                    <TextField
                      fullWidth
                      label={t("Score")}
                      value={score}
                      onChange={(e) => setScore(e.target.value)}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 3 }}>
                    <TextField
                      fullWidth
                      label={t("Instruction")}
                      value={instruction}
                      onChange={(e) => setInstruction(e.target.value)}
                      placeholder={t("Enter instruction text here")}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 3 }}>
                    {" "}
                    <TextField
                      fullWidth
                      label={t("Tooltip")}
                      value={toolTip}
                      onChange={(e) => setToolTip(e.target.value)}
                      placeholder={t("Enter tooltip text here")}
                    />
                  </Grid>
                </Grid>

                <Typography variant="subtitle2" gutterBottom>
                  {t("Selected Options")}
                </Typography>
                <Box display="flex" gap={1} flexWrap="wrap">
                  {chips.map((chip, index) => (
                    <Chip
                      key={index}
                      label={typeof chip === "string" ? chip : chip.text}
                      onDelete={() =>
                        removeChip(typeof chip === "string" ? chip : chip.text)
                      }
                      color={
                        (typeof chip === "string" ? chip : chip.text) === "Yes"
                          ? "primary"
                          : "default"
                      }
                      variant={
                        (typeof chip === "string" ? chip : chip.text) === "Yes"
                          ? "filled"
                          : "outlined"
                      }
                    />
                  ))}
                </Box>
              </Grid>

              {/* Right */}
            </Grid>

            {/* Buttons */}
            <Box mt={2} display="flex" gap={2}>
              <Button
                sx={{ textTransform: "capitalize" }}
                variant="contained"
                color="success"
                startIcon={<SaveIcon />}
                onClick={mapQuestion}
              >
                {t("Map Question")}
              </Button>
              <Button
                sx={{ textTransform: "capitalize" }}
                variant="outlined"
                startIcon={<ClearIcon />}
                onClick={clearForm}
              >
                {t("Clear Form")}
              </Button>
            </Box>
          </AccordionDetails>
        </Accordion>
      </Card>
    </Container>
  );
}
