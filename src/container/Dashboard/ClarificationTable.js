"use client"
import React from "react";
import {
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Paper,
  Box,
  Button,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useRouter } from "next/router";
import routes from "@/utils/routes";

const ClarificationTableView = ({ data }) => {
  const router = useRouter();

  const getStatusChip = (status) => {
    const props = {
      open: { color: "info" },
      submitted: { color: "warning" },
      closed: { color: "success" },
    };
    const color = props[status] || { color: "default" };
    return (
      <Chip
        label={status}
        size="small"
        color={color.color}
        sx={{ fontWeight: "bold", textTransform: "capitalize" }}
      />
    );
  };

  return (
    <Box sx={{ p: 2 }}>
      {Object.entries(data.clarifications).map(([key, group], index) => (
        <Accordion key={index} sx={{ p: 1, mb: 2, border: "1px solid #ccc" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <Typography fontWeight="bold">
                {key} | Review Date: {group.reviewedDate} | Submission Date:{" "}
                {group.submissionDate}   <Box>{getStatusChip(group?.status)}</Box>
              </Typography>
              {/* <Button
                variant="outlined"
                size="small"
                onClick={(event) => {
                  event.stopPropagation();
                  router.push(`/clarification/${key.toLowerCase()}`);
                }}
                // Add some margin so it doesn't touch the expand icon
                sx={{ mr: 2 }}
              >
                View Details
              </Button> */}
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <TableContainer component={Paper} variant="outlined">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>#</TableCell>
                    <TableCell>Section</TableCell>
                    <TableCell>Item ID</TableCell>
                    <TableCell>Clarification</TableCell>
                    {/* <TableCell>Action</TableCell> */}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {group.comments.map((comment, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{idx + 1}</TableCell>
                      <TableCell sx={{ fontWeight: "bold" }}>
                        {comment.section}
                      </TableCell>
                      <TableCell>{comment.itemId}</TableCell>
                      <TableCell>{comment.clarification}</TableCell>
                      {/* <TableCell>
                        <Button
                          variant="outlined"
                          size="small"
                          onClick={() =>
                            router.push(
                              `/clarification/${key.toLowerCase()}/${comment.itemId}`
                            )
                          }
                        >
                          View
                        </Button>
                      </TableCell> */}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
              <Button
                variant="outlined"
                size="small"
                disabled={group.status !== "open"}
                onClick={(event) => {
                  event.stopPropagation();
                  router.push(routes?.MAINCONTENT);
                }}
              >
                View Details
              </Button>
            </Box>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default ClarificationTableView;
