import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import CurriculamAC from "./CurriculamAC";
import FacultyResourcesAC from "./FacultyResourcesAC";
import InfrastructureAC from "./InfrastructureAC";
import FinancialResourcesAC from "./FinancialResourcesAC";
import LearningAndTeachingAC from "./LearningAndTeachingAC";
import ExtendedCurricularAC from "./ExtendedCurricularAC";
import GovernanceAndAdministrationAC from "./GovernanceAndAdministrationAC";
import StudentOutcomesAC from "./StudentOutcomesAC";
import ResearchAndInnovationAC from "./ResearchAndInnovationAC";
import SustainabilityOutcomesAC from "./SustainabilityOutcomesAC";
import UniquenessImpactAC from "./UniquenessImpactAC";

const QAFAC = () => {
  return (
    <Box p={2}>
      <Typography variant="h2" fontWeight="bold" gutterBottom>
        Quality Attribute Framework Affiliate College
      </Typography>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            A. Input Attribute
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <CurriculamAC />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <FacultyResourcesAC />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <InfrastructureAC />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <FinancialResourcesAC />
            </Grid>
          </Grid>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            B. Process Attribute
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <LearningAndTeachingAC />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <ExtendedCurricularAC />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <GovernanceAndAdministrationAC />
            </Grid>
          </Grid>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            C. Outcome Attribute
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <StudentOutcomesAC />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <ResearchAndInnovationAC />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <SustainabilityOutcomesAC />
            </Grid>
          </Grid>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            D. Extended Attribute
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <UniquenessImpactAC />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default QAFAC;
