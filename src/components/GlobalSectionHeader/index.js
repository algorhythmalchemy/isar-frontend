import React from "react";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const GlobalSectionHeader = ({ title }) => {
  return (
    <Box
      sx={{
        backgroundColor: "#e3e8f1",
        borderRadius: "6px",
        padding: "8px 16px",
        marginBottom: 2,
      }}
    >
      <Typography variant="body1" sx={{ color: "#1a2a56", fontWeight: 500 }}>
        {title}
      </Typography>
    </Box>
  );
};

export default GlobalSectionHeader;
