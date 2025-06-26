import ClarificationTableView from "@/container/Dashboard/ClarificationTable";
import { clarificationData } from "@/container/Dashboard/data";
import { Box } from "@mui/material";
import React from "react";

const index = () => {
  return (
    <Box>
      <ClarificationTableView data={clarificationData} />
    </Box>
  );
};

export default index;
