import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import React from "react";
import ManageIrbaTable from "./manageIrbaTable";
import Typography from "@mui/material/Typography";

export default function ClarificationIRBA() {
  return (
    <Box>
      <Grid container spacing={2}>
        <Grid size={12}>
          <Typography variant="h4">IRBA List</Typography>
        </Grid>
        <Grid size={12}>
          <ManageIrbaTable />
        </Grid>
      </Grid>
    </Box>
  );
}
