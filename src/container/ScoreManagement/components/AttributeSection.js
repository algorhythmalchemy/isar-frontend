import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Card,
  CardContent,
  Button,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CheckIcon from "@mui/icons-material/Check";
import FormFieldRenderer from "./FormFieldRenderer";

const AttributeSection = ({
  section,
  formData,
  updateField,
  fieldErrors,
  onSubmit,
  sectionStatus,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const status = sectionStatus[section.id];
  const isCompleted =
    status && status.answered === status.total && status.total > 0;

  return (
    <Paper
      elevation={1}
      sx={{
        borderRadius: "16px",
        overflow: "hidden",
        border: "1px solid",
        borderColor: "#dfe3e8",
        backgroundColor: "#f9fafb",
        mb: 2,
      }}
    >
      <Accordion
        expanded={isExpanded}
        onChange={() => setIsExpanded(!isExpanded)}
        sx={{
          "&:before": { display: "none" },
          boxShadow: "none",
          backgroundColor: "#f4f6f8",
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          sx={{
            px: 2.5,
            py: 1.25,
            "&:hover": {
              backgroundColor: "#edf2ff",
            },
          }}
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
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {isCompleted && (
                <CheckIcon fontSize="small" sx={{ color: "success.main" }} />
              )}
              <Typography variant="subtitle1" fontWeight={600}>
                {section.title}
              </Typography>
            </Box>

            {isCompleted && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  px: 1.25,
                  py: 0.25,
                  borderRadius: "999px",
                  bgcolor: "#e6f4ea",
                  color: "#1e7e34",
                }}
              >
                <Typography variant="caption" fontWeight={600}>
                  {`Entered ${status.answered} / ${status.total}`}
                </Typography>
              </Box>
            )}
          </Box>
        </AccordionSummary>

        <AccordionDetails sx={{ p: 0 }}>
          <Box sx={{ p: 3 }}>
            {section.questions.map((question) => (
              <Card
                key={question.id}
                variant="outlined"
                sx={{ mb: 3, borderRadius: 2 }}
              >
                <CardContent>
                  <FormFieldRenderer
                    question={question}
                    formData={formData}
                    updateField={updateField}
                    errors={fieldErrors}
                    onDistributeScore={true}
                  />
                </CardContent>
              </Card>
            ))}

            <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
              <Button
                variant="contained"
                onClick={() => onSubmit(section.id)}
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                Submit {section.title}
              </Button>
            </Box>
          </Box>
        </AccordionDetails>
      </Accordion>
    </Paper>
  );
};

export default AttributeSection;
