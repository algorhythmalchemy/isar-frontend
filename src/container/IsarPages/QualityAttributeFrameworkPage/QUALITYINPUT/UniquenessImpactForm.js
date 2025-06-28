import HelpTooltip from "@/components/InputFields/HelpTool";
import { Box, Card, CardContent, Grid, Typography } from "@mui/material";
import React from "react";

function UniquenessImpactForm() {
  return (
    <Grid container direction="column" spacing={3}>
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}></Grid>
              <Grid item xs={12}></Grid>
              <Grid item xs={12}></Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}

export default UniquenessImpactForm;
