import React from "react";
import { Box, Typography } from "@mui/material";

const CommonMessageBox = ({ message, reply }) => {
  return (
    <Box
      sx={{
        backgroundColor: "#fff8dc", // light yellow
        borderLeft: "4px solid #f0c040", // optional highlight
        p: 2,
        borderRadius: 1,
        mb: 2,
      }}
    >
      <Typography variant="body2" sx={{ color: "#2e7d32" }}>
        {message}
      </Typography>

      {reply && (
        <Typography
          variant="body2"
          sx={{ color: "brown", fontWeight: "bold", mt: 1 }}
        >
          Your Reply:{" "}
          <span style={{ fontWeight: "normal", color: "#333" }}>{reply}</span>
        </Typography>
      )}
    </Box>
  );
};

export default CommonMessageBox;
