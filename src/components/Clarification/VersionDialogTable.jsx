import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const VersionDialogTable = ({
  open,
  handleClose,
  title,
  versionData = [],
  clarificationMessage,
  clarificationResponse,
  children,
}) => {
  const original = versionData[0];
  const clarifications = versionData.slice(1); // Skip original

  return (
    <Dialog open={open} fullWidth maxWidth="md">
      <DialogTitle sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6">{title}</Typography>
        <IconButton onClick={handleClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Original</TableCell>
              {clarifications.map((_, index) => (
                <TableCell key={index}>{`${
                  index + 1
                } Clarification`}</TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            <TableRow>
              {/* Original Cell */}
              <TableCell>
                <Typography variant="body2">{original?.data || "-"}</Typography>
              </TableCell>

              {/* Clarification Cells */}
              {clarifications.map((ele, index) => (
                <TableCell key={index}>
                  <Typography variant="body2">{ele?.data || "-"}</Typography>
                  {ele?.clarificationMessage && (
                    <Typography
                      variant="caption"
                      color="primary.main"
                      display="block"
                    >
                      Clarification: {ele.clarificationMessage}
                    </Typography>
                  )}
                  {ele?.clarificationResponse && (
                    <Typography
                      variant="caption"
                      color="error.main"
                      display="block"
                    >
                      HEI Reply: {ele.clarificationResponse}
                    </Typography>
                  )}
                </TableCell>
              ))}
            </TableRow>

            {/* Current Version Row */}
            <TableRow>
              <TableCell colSpan={1 + clarifications.length}>
                <Typography variant="subtitle2" gutterBottom>
                  Current Version
                </Typography>
                <Box mb={1}>{children}</Box>
                {clarificationMessage && (
                  <Typography
                    variant="caption"
                    color="warning.main"
                    display="block"
                  >
                    Clarification: {clarificationMessage}
                  </Typography>
                )}
                {clarificationResponse && (
                  <Typography
                    variant="caption"
                    color="error.main"
                    display="block"
                  >
                    HEI Reply: {clarificationResponse}
                  </Typography>
                )}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </DialogContent>
    </Dialog>
  );
};

export default VersionDialogTable;
