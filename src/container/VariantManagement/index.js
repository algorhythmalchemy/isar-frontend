"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Container,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Paper,
  Button,
  TextField,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControlLabel,
  Checkbox,
  Grid,
  CircularProgress,
  Alert,
  FormGroup,
  IconButton,
  Tooltip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Divider,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AddIcon from "@mui/icons-material/Add";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SubdirectoryArrowRightIcon from "@mui/icons-material/SubdirectoryArrowRight";
import { INSTITUTION_CATEGORIES, COLLEGE_TYPES } from "./constants";

const API_BASE_URL = "http://localhost:8080/api/v1/variant-management";

// ==========================================
// 0. HELPER: Natural Sort for IDs (1.1, 1.2, 1.10)
// ==========================================
const sortById = (a, b) => {
  if (!a.id || !b.id) return 0;
  return a.id.localeCompare(b.id, undefined, {
    numeric: true,
    sensitivity: "base",
  });
};

// ==========================================
// 1. COMPONENT: Input Preview
// ==========================================
const InputPreview = ({ question }) => {
  // REQUIREMENT: Ratio = No Preview (YearWise now has preview)
  if (question.type === "ratio") {
    return null;
  }

  // --- PREVIEW: YearWise (Table) ---
  if (question.type === "yearWise") {
    if (
      !question.numberOfYears ||
      !question.tableColumns ||
      question.tableColumns.length === 0
    ) {
      return (
        <Typography variant="caption" color="text.secondary">
          No table structure defined yet.
        </Typography>
      );
    }

    const yearsCount = parseInt(question.numberOfYears, 10);
    const staticCols = question.tableColumns;

    const rows =
      question.tableRows && question.tableRows.length > 0
        ? question.tableRows
        : [new Array(staticCols.length).fill("Sample Value")];

    // Generate Year Headers (Year 1, Year 2...)
    const yearHeaders = Array.from(
      { length: yearsCount },
      (_, i) => `Year ${i + 1}`,
    );

    return (
      <Box sx={{ mt: 2, overflowX: "auto" }}>
        <Typography
          variant="caption"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            color: "#6c757d",
            mb: 1,
            fontWeight: "bold",
            textTransform: "uppercase",
          }}
        >
          <VisibilityIcon fontSize="inherit" /> Table Preview
        </Typography>
        <TableContainer component={Paper} variant="outlined">
          <Table size="small">
            <TableHead sx={{ bgcolor: "#f5f5f5" }}>
              <TableRow>
                {/* Static Headers */}
                {staticCols.map((col, idx) => (
                  <TableCell
                    key={`th-static-${idx}`}
                    sx={{ fontWeight: "bold" }}
                  >
                    {col}
                  </TableCell>
                ))}
                {/* Year Headers */}
                {yearHeaders.map((year, idx) => (
                  <TableCell
                    key={`th-year-${idx}`}
                    sx={{ fontWeight: "bold", textAlign: "center" }}
                  >
                    {year}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((rowArray, rIdx) => (
                <TableRow key={`tr-${rIdx}`}>
                  {/* UPDATED: Render Static Columns dynamically */}
                  {staticCols.map((_, cIdx) => (
                    <TableCell key={`td-static-${rIdx}-${cIdx}`}>
                      {/* 
                          Check if rowArray is an array (new format) or string (old format fallback). 
                          Render the specific text for this column.
                      */}
                      {Array.isArray(rowArray)
                        ? rowArray[cIdx]
                        : cIdx === 0
                          ? rowArray
                          : ""}
                    </TableCell>
                  ))}

                  {/* Year Inputs (Disabled placeholders) */}
                  {yearHeaders.map((_, yIdx) => (
                    <TableCell key={`td-year-${rIdx}-${yIdx}`}>
                      <TextField
                        disabled
                        size="small"
                        placeholder="Value"
                        fullWidth
                        sx={{ bgcolor: "#fff" }}
                      />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Typography
        variant="caption"
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.5,
          color: "#6c757d",
          mb: 1,
          fontWeight: "bold",
          textTransform: "uppercase",
        }}
      >
        <VisibilityIcon fontSize="inherit" /> User View Preview
      </Typography>

      {/* REQUIREMENT: Value = Single Text Box "Enter Value" */}
      {question.type === "value" && (
        <Box sx={{ maxWidth: "400px" }}>
          <TextField
            fullWidth
            disabled
            placeholder="Enter Value"
            variant="outlined"
            size="small"
            sx={{
              backgroundColor: "#fff",
              "& .MuiInputBase-input": { cursor: "not-allowed" },
            }}
          />
        </Box>
      )}

      {/* REQUIREMENT: Option Group = Checkboxes */}
      {question.type === "optionGroup" && (
        <Box sx={{ ml: 1 }}>
          <FormGroup>
            {question.options && question.options.length > 0 ? (
              question.options.map((option, idx) => (
                <FormControlLabel
                  key={option.key || idx}
                  control={<Checkbox disabled checked={false} />}
                  label={
                    <Typography variant="body2" sx={{ color: "#333" }}>
                      {option.key}. {option.label}
                    </Typography>
                  }
                  sx={{ mb: 0.5 }}
                />
              ))
            ) : (
              <Typography variant="caption" color="error">
                No options defined.
              </Typography>
            )}
          </FormGroup>
        </Box>
      )}
    </Box>
  );
};

// ==========================================
// 2. COMPONENT: Recursive Question Node
// ==========================================
const QuestionNode = ({
  question,
  onAddSubQuestion,
  onEdit,
  onDelete,
  level = 0,
}) => {
  // SORTING: Sort sub-questions before rendering
  const sortedSubQuestions = question.subQuestions
    ? [...question.subQuestions].sort(sortById)
    : [];

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        mb: 2,
        border: "1px solid #e0e0e0",
        borderRadius: 2,
        ml: level * 3, // Indentation
        borderLeft: level > 0 ? "1px solid #e0e0e0" : "none",
        backgroundColor: level % 2 === 0 ? "#ffffff" : "#f8f9fa",
        position: "relative",
      }}
    >
      {/* Header Row */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          mb: 1,
        }}
      >
        <Box sx={{ flex: 1, pr: 2 }}>
          <Typography
            variant="h6"
            sx={{ fontSize: "1.1rem", fontWeight: 700, color: "#000" }}
          >
            {question.id} {question.label}
          </Typography>
          {level > 0 && (
            <Typography
              component="span"
              variant="caption"
              sx={{
                bgcolor: "#e3f2fd",
                color: "#333",
                px: 1,
                py: 0.2,
                borderRadius: 1,
                mt: 0.5,
                display: "inline-block",
                fontWeight: 600,
              }}
            >
              Sub-Question
            </Typography>
          )}
        </Box>

        {/* Actions */}
        <Box sx={{ display: "flex", gap: 0.5 }}>
          <Tooltip title="Add Nested Sub-Question">
            <IconButton
              size="small"
              sx={{ color: "#333" }}
              onClick={() => onAddSubQuestion(question.id)}
            >
              <SubdirectoryArrowRightIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit Question">
            <IconButton
              size="small"
              sx={{ color: "#4caf50" }}
              onClick={() => onEdit(question)}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete Question">
            <IconButton
              size="small"
              sx={{ color: "#f44336" }}
              onClick={() => onDelete(question.id)}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* Description */}
      {question.description && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 3, whiteSpace: "pre-wrap", lineHeight: 1.6 }}
        >
          {question.description}
        </Typography>
      )}

      {/* Input Preview */}
      <InputPreview question={question} />

      {/* Recursive Children (SORTED) */}
      {sortedSubQuestions.length > 0 && (
        <Box sx={{ mt: 3, pt: 2, borderTop: "1px dashed #e0e0e0" }}>
          {sortedSubQuestions.map((subQ, idx) => (
            <QuestionNode
              key={subQ.id || idx}
              question={subQ}
              onAddSubQuestion={onAddSubQuestion}
              onEdit={onEdit}
              onDelete={onDelete}
              level={level + 1}
            />
          ))}
        </Box>
      )}
    </Paper>
  );
};

// ==========================================
// 3. MAIN COMPONENT: VariantManagement
// ==========================================
const VariantManagement = () => {
  // State
  const [selectedInstitution, setSelectedInstitution] = useState("");
  const [selectedCollegeType, setSelectedCollegeType] = useState("");
  const [attributes, setAttributes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Dialogs
  const [openAttributeDialog, setOpenAttributeDialog] = useState(false);
  const [openQuestionDialog, setOpenQuestionDialog] = useState(false);
  const [openGroupDialog, setOpenGroupDialog] = useState(false);

  // Context
  const [currentAttributeId, setCurrentAttributeId] = useState(null);
  const [parentQuestionId, setParentQuestionId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [newGroupName, setNewGroupName] = useState("");

  //DropDown handling
  const [expandedAccordion, setExpandedAccordion] = useState(null);

  // Forms
  const [attributeForm, setAttributeForm] = useState({
    id: "",
    title: "",
    group: "",
  });

  const [questionForm, setQuestionForm] = useState({
    id: "",
    type: "value", // Default
    label: "",
    description: "",
    fields: [],
    options: [],
    numberOfYears: "",
    tableColumns: [],
    tableRows: [],
  });

  //dropdown handling
  const handleAccordionChange = (accordionId) => (event, isExpanded) => {
    setExpandedAccordion(isExpanded ? accordionId : null);
  };

  // --- API ---
  const fetchConfiguration = async () => {
    if (!selectedInstitution || !selectedCollegeType) {
      setAttributes([]);
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.get(
        `${API_BASE_URL}/${selectedInstitution}/${selectedCollegeType}`,
      );
      setAttributes(response.data.attributes || []);
    } catch (err) {
      console.error("Error fetching config:", err);
      setError("Failed to load configuration.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchConfiguration();
  }, [selectedInstitution, selectedCollegeType]);

  const handleInstitutionChange = (e) => {
    setSelectedInstitution(e.target.value);
    setSelectedCollegeType("");
    setAttributes([]);
  };

  // --- Attribute Logic ---
  const handleAddGroupClick = () => {
    setNewGroupName("");
    setOpenGroupDialog(true);
  };

  const handleSaveGroup = () => {
    if (!newGroupName.trim()) {
      alert("Please enter a group name");
      return;
    }
    setOpenGroupDialog(false);
    handleAddAttribute(newGroupName.trim());
  };

  const handleAddAttribute = (prefilledGroup = "") => {
    setAttributeForm({
      id: "",
      title: "",
      group: prefilledGroup,
    });
    setIsEditing(false);
    setOpenAttributeDialog(true);
  };

  const handleEditAttribute = (attr) => {
    setAttributeForm(attr);
    setIsEditing(true);
    setOpenAttributeDialog(true);
  };

  const handleSaveAttribute = async () => {
    if (!attributeForm.id) return;
    try {
      setIsLoading(true);
      await axios.post(
        `${API_BASE_URL}/${selectedInstitution}/${selectedCollegeType}/attribute`,
        attributeForm,
      );
      await fetchConfiguration();
      setOpenAttributeDialog(false);
    } catch (err) {
      setError("Failed to save attribute.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAttribute = async (attrId) => {
    if (!window.confirm("Delete Attribute?")) return;
    try {
      setIsLoading(true);
      await axios.delete(
        `${API_BASE_URL}/${selectedInstitution}/${selectedCollegeType}/attribute/${attrId}`,
      );
      await fetchConfiguration();
    } catch (err) {
      setError("Failed to delete attribute.");
    } finally {
      setIsLoading(false);
    }
  };

  // --- Question Logic ---
  const resetQuestionForm = (parentId = null) => {
    setParentQuestionId(parentId);
    setQuestionForm({
      id: parentId ? `${parentId}.` : "",
      type: "value",
      label: "",
      description: "",
      fields: [],
      options: [],
      numberOfYears: "",
      tableColumns: [],
      tableRows: [],
    });
  };

  const handleAddRootQuestion = (attrId) => {
    setCurrentAttributeId(attrId);
    resetQuestionForm(null);
    setIsEditing(false);
    setOpenQuestionDialog(true);
  };

  const handleAddSubQuestion = (attrId, parentId) => {
    setCurrentAttributeId(attrId);
    resetQuestionForm(parentId);
    setIsEditing(false);
    setOpenQuestionDialog(true);
  };

  const handleEditQuestion = (attrId, question) => {
    setCurrentAttributeId(attrId);
    setQuestionForm({
      ...question,
      // Ensure defaults if fields are missing from DB
      numberOfYears: question.numberOfYears ?? "",
      tableColumns: question.tableColumns ?? [],
      tableRows: question.tableRows ?? [],
    });
    setIsEditing(true);
    setOpenQuestionDialog(true);
  };

  const handleSaveQuestion = async () => {
    if (!questionForm.id) return;
    try {
      setIsLoading(true);
      let url = `${API_BASE_URL}/${selectedInstitution}/${selectedCollegeType}/attribute/${currentAttributeId}/question`;
      if (parentQuestionId && !isEditing) {
        url += `?parentId=${parentQuestionId}`;
      }
      await axios.post(url, questionForm);
      await fetchConfiguration();
      setOpenQuestionDialog(false);
    } catch (err) {
      setError("Failed to save question.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteQuestion = async (attrId, qId) => {
    if (!window.confirm("Delete Question?")) return;
    try {
      setIsLoading(true);
      await axios.delete(
        `${API_BASE_URL}/${selectedInstitution}/${selectedCollegeType}/attribute/${attrId}/question/${qId}`,
      );
      await fetchConfiguration();
    } catch (err) {
      setError("Failed to delete question.");
    } finally {
      setIsLoading(false);
    }
  };

  // --- Form Helper ---
  const handleQuestionTypeChange = (val) => {
    setQuestionForm({
      ...questionForm,
      type: val,
      fields: [],
      options: [],
      numberOfYears: "",
      tableColumns: [],
      tableRows: [],
    });
  };

  // Option Group Helpers
  const addOption = () =>
    setQuestionForm({
      ...questionForm,
      options: [...questionForm.options, { key: "", label: "" }],
    });
  const updateOption = (i, k, v) => {
    const o = [...questionForm.options];
    o[i][k] = v;
    setQuestionForm({ ...questionForm, options: o });
  };
  const removeOption = (i) =>
    setQuestionForm({
      ...questionForm,
      options: questionForm.options.filter((_, x) => x !== i),
    });

  // ==========================================
  // UPDATED: YearWise Logic for 2D Arrays
  // ==========================================

  // 1. ADD COLUMN
  const addTableColumn = () => {
    // Add new column header
    const newCols = [...questionForm.tableColumns, "New Column"];
    // Add an empty cell to the end of EVERY existing row to keep dimensions synced
    const newRows = questionForm.tableRows.map((row) =>
      Array.isArray(row) ? [...row, ""] : [row, ""],
    );

    setQuestionForm({
      ...questionForm,
      tableColumns: newCols,
      tableRows: newRows,
    });
  };

  // 2. UPDATE COLUMN HEADER
  const updateTableColumn = (idx, value) => {
    const updated = [...questionForm.tableColumns];
    updated[idx] = value;
    setQuestionForm({ ...questionForm, tableColumns: updated });
  };

  // 3. REMOVE COLUMN
  const removeTableColumn = (idx) => {
    if (questionForm.tableColumns.length <= 1) return; // Prevent removing last column

    const newCols = questionForm.tableColumns.filter((_, i) => i !== idx);
    // Remove the specific cell at 'idx' from EVERY row
    const newRows = questionForm.tableRows.map((row) => {
      // Handle migration if row is string (though it should be array now)
      const rowArr = Array.isArray(row) ? row : [row];
      return rowArr.filter((_, i) => i !== idx);
    });

    setQuestionForm({
      ...questionForm,
      tableColumns: newCols,
      tableRows: newRows,
    });
  };

  // 4. ADD ROW (Initialize with empty strings for all columns)
  const addTableRow = () => {
    const emptyRow = new Array(questionForm.tableColumns.length).fill("");
    setQuestionForm({
      ...questionForm,
      tableRows: [...questionForm.tableRows, emptyRow],
    });
  };

  // 5. UPDATE CELL IN ROW (rowIdx, colIdx)
  const updateTableRowCell = (rowIdx, colIdx, value) => {
    // Deep copy rows
    const updatedRows = [...questionForm.tableRows];
    // Ensure we are working with an array for the specific row
    const targetRow = Array.isArray(updatedRows[rowIdx])
      ? [...updatedRows[rowIdx]]
      : [updatedRows[rowIdx]];

    // Expand row if columns were added but row data wasn't synced (safeguard)
    while (targetRow.length <= colIdx) targetRow.push("");

    targetRow[colIdx] = value;
    updatedRows[rowIdx] = targetRow;

    setQuestionForm({ ...questionForm, tableRows: updatedRows });
  };

  // 6. REMOVE ROW
  const removeTableRow = (idx) => {
    const updated = questionForm.tableRows.filter((_, i) => i !== idx);
    setQuestionForm({ ...questionForm, tableRows: updated });
  };

  // --- Grouping & Sorting ---
  const sortedAttributes = [...attributes].sort(sortById);
  const groupedAttributes = sortedAttributes.reduce((acc, attribute) => {
    if (!acc[attribute.group]) acc[attribute.group] = [];
    acc[attribute.group].push(attribute);
    return acc;
  }, {});

  const availableCollegeTypes = selectedInstitution
    ? COLLEGE_TYPES[selectedInstitution] || []
    : [];

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        Variant Management
      </Typography>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Selectors */}
      <Paper
        elevation={1}
        sx={{
          p: 3,
          mb: 4,
          borderRadius: 2,
          border: "1px solid #dfe3e8",
          bgcolor: "#f9fafb",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <FormControl fullWidth sx={{ maxWidth: 400 }}>
            <InputLabel>Select Institution Category</InputLabel>
            <Select
              value={selectedInstitution}
              label="Select Institution Category"
              onChange={handleInstitutionChange}
              sx={{ bgcolor: "#fff" }}
            >
              <MenuItem value={INSTITUTION_CATEGORIES.UNIVERSITY}>
                {INSTITUTION_CATEGORIES.UNIVERSITY}
              </MenuItem>
              <MenuItem value={INSTITUTION_CATEGORIES.AFFILIATED}>
                {INSTITUTION_CATEGORIES.AFFILIATED}
              </MenuItem>
              <MenuItem value={INSTITUTION_CATEGORIES.AUTONOMOUS}>
                {INSTITUTION_CATEGORIES.AUTONOMOUS}
              </MenuItem>
            </Select>
          </FormControl>
          {selectedInstitution && (
            <FormControl fullWidth sx={{ maxWidth: 400 }}>
              <InputLabel>Select College Type</InputLabel>
              <Select
                value={selectedCollegeType}
                label="Select College Type"
                onChange={(e) => setSelectedCollegeType(e.target.value)}
                sx={{ bgcolor: "#fff" }}
              >
                {availableCollegeTypes.map((type) => (
                  <MenuItem key={type.id} value={type.id}>
                    {type.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
        </Box>
      </Paper>

      {/* Main Content */}
      {selectedInstitution && selectedCollegeType ? (
        <Paper
          elevation={1}
          sx={{
            p: 3,
            borderRadius: 2,
            border: "1px solid #dfe3e8",
            bgcolor: "#f9fafb",
          }}
        >
          <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleAddGroupClick}
            >
              Add Group
            </Button>
            <Button
              variant="outlined"
              startIcon={<AddIcon />}
              onClick={() => handleAddAttribute("")}
            >
              Add Attribute
            </Button>
          </Box>

          {Object.entries(groupedAttributes).map(
            ([groupLabel, groupAttributes]) => (
              <Box key={groupLabel} sx={{ mb: 5 }}>
                {/* Group Header */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mb: 2,
                    pb: 1,
                    borderBottom: "2px solid #e0e0e0",
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, color: "#333" }}
                  >
                    {groupLabel}
                  </Typography>
                  <Tooltip title={`Add Attribute to ${groupLabel}`}>
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => handleAddAttribute(groupLabel)}
                      sx={{
                        bgcolor: "#e3f2fd",
                        "&:hover": { bgcolor: "#bbdefb" },
                      }}
                    >
                      <AddIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>

                {groupAttributes.map((attribute) => (
                  <Accordion
                    key={attribute.id}
                    expanded={expandedAccordion === attribute.id}
                    onChange={handleAccordionChange(attribute.id)}
                    sx={{
                      mb: 2,
                      boxShadow: "none",
                      border: "1px solid #ddd",
                      "&:before": { display: "none" },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon />}
                      sx={{ bgcolor: "#fff" }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          width: "100%",
                          pr: 2,
                        }}
                      >
                        <Typography variant="subtitle1" fontWeight="600">
                          {attribute.id}: {attribute.title}{" "}
                          <Typography
                            component="span"
                            variant="caption"
                            color="text.secondary"
                          ></Typography>
                        </Typography>
                        <Box onClick={(e) => e.stopPropagation()}>
                          <Tooltip title="Edit Attribute">
                            <IconButton
                              size="small"
                              onClick={() => handleEditAttribute(attribute)}
                              color="primary"
                            >
                              <EditIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete Attribute">
                            <IconButton
                              size="small"
                              onClick={() =>
                                handleDeleteAttribute(attribute.id)
                              }
                              color="error"
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </Box>
                    </AccordionSummary>
                    <AccordionDetails
                      sx={{ bgcolor: "#fff", borderTop: "1px solid #eee" }}
                    >
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<AddIcon />}
                        onClick={() => handleAddRootQuestion(attribute.id)}
                        sx={{ mb: 3 }}
                      >
                        Add Root Question
                      </Button>

                      {/* SORTING 2: Sort Root Questions before rendering */}
                      {attribute.questions &&
                        attribute.questions
                          .sort(sortById)
                          .map((question, idx) => (
                            <QuestionNode
                              key={question.id || idx}
                              question={question}
                              onAddSubQuestion={(parentId) =>
                                handleAddSubQuestion(attribute.id, parentId)
                              }
                              onEdit={(q) =>
                                handleEditQuestion(attribute.id, q)
                              }
                              onDelete={(qId) =>
                                handleDeleteQuestion(attribute.id, qId)
                              }
                            />
                          ))}
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Box>
            ),
          )}
        </Paper>
      ) : (
        <Paper sx={{ p: 6, textAlign: "center", border: "2px dashed #dfe3e8" }}>
          <Typography color="text.secondary">
            Select Institution and Type.
          </Typography>
        </Paper>
      )}

      {/* --- Add Group Dialog --- */}
      <Dialog
        open={openGroupDialog}
        onClose={() => setOpenGroupDialog(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Add New Group</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            margin="dense"
            label="Group Name"
            value={newGroupName}
            onChange={(e) => setNewGroupName(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenGroupDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveGroup} variant="contained">
            Next
          </Button>
        </DialogActions>
      </Dialog>

      {/* --- Attribute Dialog --- */}
      <Dialog
        open={openAttributeDialog}
        onClose={() => setOpenAttributeDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {isEditing ? "Edit Attribute" : "Add Attribute"}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="ID"
                value={attributeForm.id}
                disabled={isEditing}
                onChange={(e) =>
                  setAttributeForm({ ...attributeForm, id: e.target.value })
                }
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Title"
                value={attributeForm.title}
                onChange={(e) =>
                  setAttributeForm({ ...attributeForm, title: e.target.value })
                }
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Group"
                value={attributeForm.group}
                onChange={(e) =>
                  setAttributeForm({ ...attributeForm, group: e.target.value })
                }
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAttributeDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveAttribute} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* --- Question Dialog --- */}
      <Dialog
        open={openQuestionDialog}
        onClose={() => setOpenQuestionDialog(false)}
        maxWidth="lg" // Increased width for better table editing
        fullWidth
      >
        <DialogTitle>
          {isEditing ? "Edit Question" : "Add Question"}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="ID"
                value={questionForm.id}
                disabled={isEditing}
                onChange={(e) =>
                  setQuestionForm({ ...questionForm, id: e.target.value })
                }
              />
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel>Type</InputLabel>
                <Select
                  value={questionForm.type}
                  label="Type"
                  onChange={(e) => handleQuestionTypeChange(e.target.value)}
                >
                  <MenuItem value="none">None</MenuItem>
                  <MenuItem value="value">Value</MenuItem>
                  <MenuItem value="ratio">Ratio</MenuItem>
                  <MenuItem value="optionGroup">Option Group</MenuItem>
                  <MenuItem value="yearWise">YearWise</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Label"
                value={questionForm.label}
                onChange={(e) =>
                  setQuestionForm({ ...questionForm, label: e.target.value })
                }
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Description"
                value={questionForm.description}
                onChange={(e) =>
                  setQuestionForm({
                    ...questionForm,
                    description: e.target.value,
                  })
                }
              />
            </Grid>

            {/* --- Option Group Fields --- */}
            {questionForm.type === "optionGroup" && (
              <Grid item xs={12}>
                <Typography variant="subtitle2">Options</Typography>
                {questionForm.options.map((o, i) => (
                  <Box key={i} display="flex" gap={1} mb={1}>
                    <TextField
                      size="small"
                      label="Key"
                      value={o.key}
                      onChange={(e) => updateOption(i, "key", e.target.value)}
                    />
                    <TextField
                      size="small"
                      label="Label"
                      value={o.label}
                      onChange={(e) => updateOption(i, "label", e.target.value)}
                      fullWidth
                    />
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => removeOption(i)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                ))}
                <Button
                  size="small"
                  startIcon={<AddIcon />}
                  onClick={addOption}
                >
                  Add Option
                </Button>
              </Grid>
            )}

            {/* --- YearWise Configuration (UPDATED) --- */}
            {questionForm.type === "yearWise" && (
              <Grid item xs={12}>
                <Divider sx={{ my: 2 }} />
                <Typography variant="h6" color="primary" gutterBottom>
                  YearWise Table Configuration
                </Typography>

                <Grid container spacing={3}>
                  {/* 1. Basic Settings */}
                  <Grid item xs={12} sm={3}>
                    <TextField
                      fullWidth
                      type="number"
                      label="No. of Years"
                      value={questionForm.numberOfYears}
                      onChange={(e) =>
                        setQuestionForm({
                          ...questionForm,
                          numberOfYears: e.target.value,
                        })
                      }
                      helperText="Data columns"
                    />
                  </Grid>

                  {/* 2. Static Columns Definition */}
                  <Grid item xs={12} sm={9}>
                    <Paper variant="outlined" sx={{ p: 2 }}>
                      <Typography
                        variant="subtitle2"
                        sx={{ mb: 1, fontWeight: "bold" }}
                      >
                        Step 1: Define Static Columns
                      </Typography>
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                        {questionForm.tableColumns.map((col, idx) => (
                          <Box
                            key={idx}
                            display="flex"
                            alignItems="center"
                            gap={0.5}
                            sx={{
                              border: "1px solid #ddd",
                              borderRadius: 1,
                              p: 0.5,
                              bgcolor: "#f5f5f5",
                            }}
                          >
                            <TextField
                              variant="standard"
                              InputProps={{ disableUnderline: true }}
                              value={col}
                              onChange={(e) =>
                                updateTableColumn(idx, e.target.value)
                              }
                              sx={{
                                width: "120px",
                                input: {
                                  fontSize: "0.9rem",
                                  textAlign: "center",
                                },
                              }}
                            />
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => removeTableColumn(idx)}
                              disabled={questionForm.tableColumns.length <= 1}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        ))}
                        <Button
                          startIcon={<AddIcon />}
                          size="small"
                          onClick={addTableColumn}
                          sx={{ whiteSpace: "nowrap" }}
                        >
                          Add Column
                        </Button>
                      </Box>
                    </Paper>
                  </Grid>

                  {/* 3. Row Data Entry */}
                  <Grid item xs={12}>
                    <Paper variant="outlined" sx={{ p: 2 }}>
                      <Typography
                        variant="subtitle2"
                        sx={{ mb: 2, fontWeight: "bold" }}
                      >
                        Step 2: Define Row Data (Static Columns Only)
                      </Typography>

                      {/* Simple Table to edit rows */}
                      <TableContainer>
                        <Table size="small">
                          <TableHead>
                            <TableRow>
                              {questionForm.tableColumns.map((col, i) => (
                                <TableCell key={i} sx={{ fontWeight: "bold" }}>
                                  {col}
                                </TableCell>
                              ))}
                              <TableCell width={50} align="center">
                                Action
                              </TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {questionForm.tableRows.map((rowArray, rIdx) => (
                              <TableRow key={rIdx}>
                                {/* Render input for each column in the row */}
                                {questionForm.tableColumns.map((_, cIdx) => (
                                  <TableCell key={`${rIdx}-${cIdx}`}>
                                    <TextField
                                      fullWidth
                                      size="small"
                                      multiline
                                      placeholder="..."
                                      // Safely access the cell value if row is array
                                      value={
                                        Array.isArray(rowArray)
                                          ? rowArray[cIdx] || ""
                                          : cIdx === 0
                                            ? rowArray
                                            : ""
                                      }
                                      onChange={(e) =>
                                        updateTableRowCell(
                                          rIdx,
                                          cIdx,
                                          e.target.value,
                                        )
                                      }
                                      sx={{ bgcolor: "#fff" }}
                                    />
                                  </TableCell>
                                ))}
                                <TableCell align="center">
                                  <IconButton
                                    size="small"
                                    color="error"
                                    onClick={() => removeTableRow(rIdx)}
                                  >
                                    <DeleteIcon fontSize="small" />
                                  </IconButton>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>

                      <Button
                        startIcon={<AddIcon />}
                        sx={{ mt: 1 }}
                        onClick={addTableRow}
                        disabled={questionForm.tableColumns.length === 0}
                      >
                        Add Row
                      </Button>
                    </Paper>
                  </Grid>
                </Grid>
              </Grid>
            )}
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenQuestionDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveQuestion} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default VariantManagement;
