import React from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import Grid from "@mui/material/Grid";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

import DownloadIcon from "@mui/icons-material/Download";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

import { useTranslation } from "react-i18next";

const GlobalNotesCard = ({
  noteHeading = "",
  noteTitle = "",
  noteItems = "",
  buttonGroupOptions = [],
}) => {
  const { t } = useTranslation();
  const { isButtonGroup, downloadData, onDownloadClick } = buttonGroupOptions;

  return (
    <Box sx={{ backgroundColor: "#f5f8fc", p: 2 }}>
      <Typography variant="h6" color="text.secondary" gutterBottom>
        {noteHeading}
      </Typography>
      <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
        {noteTitle}:
      </Typography>

      <Paper
        variant="outlined"
        sx={{ p: 2, backgroundColor: "#fff", borderRadius: 2 }}
      >
        <List sx={{ pl: 1 }}>
          {noteItems.map((item, index) => (
            <ListItem
              key={index}
              alignItems="center"
              disableGutters
              sx={{ padding: 0, marginBottom: 0 }}
            >
              <ListItemIcon sx={{ minWidth: "20px" }}>
                <FiberManualRecordIcon sx={{ fontSize: 8, color: "red" }} />
              </ListItemIcon>
              <ListItemText primary={item} />
            </ListItem>
          ))}
        </List>

        {isButtonGroup && downloadData && (
          <Box>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              {t("Please Download the prescribed excel format")}
            </Typography>
            <Grid container spacing={2}>
              {downloadData.map((data, index) => (
                <Grid key={index} size={{ xs: 12 }}>
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 600 }}
                    gutterBottom
                  >
                    {data.label}
                  </Typography>
                  <ButtonGroup
                    orientation="horizontal"
                    variant="contained"
                    sx={{
                      flexWrap: "wrap",
                    }}
                  >
                    {data.files.map((file, index) => (
                      <Button
                        title={
                          file?.label
                            ? `Download ${file?.label}`
                            : "Download File"
                        }
                        key={`${data.label}-${index}`}
                        startIcon={<DownloadIcon />}
                        onClick={() => onDownloadClick(file.path, file.name)}
                        sx={{
                          backgroundColor: "#dbeafe",
                          color: "#1e3a8a",
                          textTransform: "none",
                          "&:hover": {
                            backgroundColor: "#bfdbfe",
                          },
                        }}
                      >
                        {file.label}
                      </Button>
                    ))}
                  </ButtonGroup>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default GlobalNotesCard;
