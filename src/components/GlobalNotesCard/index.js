import React from "react";
import {
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Typography,
} from "@mui/material";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import { useTranslation } from "react-i18next";

const noteItems = [
  "The ISAR has to be filled in an online format available on the NAAC website.",
  "The QAF given below presents the Metrics for all the eleven Attributes.",
  <>
    For the Metrics wherever formula is given, it must be noted that these are
    given merely to inform the HEIs about the manner in which data submitted
    will be used.{" "}
    <Typography component="span" fontStyle="italic" display="inline">
      That is the actual online format seeks only data in specified manner which
      will be processed digitally.
    </Typography>
  </>,
  "Metric wise score is also given.",
];

const GlobalNotesCard = ({ noteHeading }) => {
  const { t } = useTranslation();

  return (
    <Box sx={{ backgroundColor: "#f5f8fc", p: 2 }}>
      <Typography variant="h6" color="text.secondary" gutterBottom>
        {t(noteHeading)}
      </Typography>
      <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
        {t("Important Notes")}
      </Typography>

      <Paper
        variant="outlined"
        sx={{ p: 2, backgroundColor: "#fff", borderRadius: 2 }}
      >
        <List sx={{ pl: 1 }}>
          {noteItems.map((item, index) => (
            <ListItem key={index} alignItems="center" disableGutters>
              <ListItemIcon sx={{ minWidth: "30px" }}>
                <FiberManualRecordIcon sx={{ fontSize: 8, color: "red" }} />
              </ListItemIcon>
              <ListItemText primary={t(item)} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );
};

export default GlobalNotesCard;
