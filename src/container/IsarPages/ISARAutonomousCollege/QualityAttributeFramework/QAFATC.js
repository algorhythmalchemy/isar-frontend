import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import CurriculamATC from "./CurriculamATC";
import FacultyResourcesATC from "./FacultyResourcesATC";
import InfrastructureATC from "./InfrastructureATC";
import FinancialResourcesATC from "./FinancialResourcesATC";
import LearningAndTeachingATC from "./LearningAndTeachingATC";
import ExtendedCurricularATC from "./ExtendedCurricularATC";
import GovernanceAndAdministrationATC from "./GovernanceAndAdministrationATC";
import StudentOutcomesATC from "./StudentOutcomesATC";
import ResearchAndInnovationATC from "./ResearchAndInnovationATC";
import SustainabilityOutcomesATC from "./SustainabilityOutcomesATC";
import UniquenessImpactATC from "./UniquenessImpactATC";

const QAFATC = () => {
  return (
    <Box p={2}>
      <Typography variant="h2" fontWeight="bold" gutterBottom>
        Quality Attribute Framework Autonomous College
      </Typography>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            A. Input Attribute
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <CurriculamATC />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <FacultyResourcesATC />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <InfrastructureATC />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <FinancialResourcesATC />
            </Grid>
          </Grid>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            B. Process Attribute
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <LearningAndTeachingATC />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <ExtendedCurricularATC />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <GovernanceAndAdministrationATC />
            </Grid>
          </Grid>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            C. Outcome Attribute
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <StudentOutcomesATC />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <ResearchAndInnovationATC />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <SustainabilityOutcomesATC />
            </Grid>
          </Grid>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            D. Extended Attribute
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <UniquenessImpactATC />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default QAFATC;
