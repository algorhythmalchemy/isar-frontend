import React from "react";

import { Box, Typography } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

function CommonCalrificationReplay({ message, reply }) {
  return (
    <Box
      sx={{
        marginTop: "10px",
        marginBottom: "10px",
        backgroundColor: "#fff8dc",
        borderLeft: "4px solid #f0c040",
        p: 2,
        borderRadius: 1,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
      }}
    >
      <Box>
        <Typography variant="body2">
          <span style={{ color: "red", fontWeight: "bold" }}>
            Clarification :
          </span>{" "}
          <span style={{ color: "#2e7d32" }}>{message}</span>
        </Typography>

        {reply && (
          <Typography variant="body2" sx={{ mt: 1 }}>
            <span style={{ color: "red", fontWeight: "bold" }}>
              Your Reply:
            </span>{" "}
            <span style={{ color: "#333" }}>{reply}</span>
          </Typography>
        )}
      </Box>

      {/* Tick Icon on right using flex layout */}
      <CheckCircleIcon sx={{ color: "#2e7d32", mt: 0.5 }} />
    </Box>
  );
}

export default CommonCalrificationReplay;
