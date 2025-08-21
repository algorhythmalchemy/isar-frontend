import React from "react";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import Head from "next/head";
import ISARDashboardHSU from "@/container/IsarPages/ISARHealthScienceUniversity/ISARDashboard/ISARDashboardHSU";
import ProfileOfHSU from "@/container/IsarPages/ISARHealthScienceUniversity/ProfileOfHealthScienceUniversity/ProfileOfHSU";
import ExecutiveSummaryHSU from "@/container/IsarPages/ISARHealthScienceUniversity/ExecutiveSummary/ExecutiveSummaryHSU";
import ExtendedProfileHSU from "@/container/IsarPages/ISARHealthScienceUniversity/ExtendedProfile/ExtendedProfileHSU";
import QAFHSU from "@/container/IsarPages/ISARHealthScienceUniversity/QualityAttributeFramework/QAFHSU";
import StudentDetailsHSU from "@/container/IsarPages/ISARHealthScienceUniversity/StudentDetails/StudentDetailsHSU";
import Grid from "@mui/system/Grid";

export default function Test() {
  return (
    <Box>
      <Head>
        <title>Test | NAAC</title>
        <meta name="description" content="NAAC Test" />
        <meta property="og:title" content="Test" />
        <meta property="og:description" content="NAAC Test" />
      </Head>
      {/* <Typography>This is test Page</Typography> */}
      {/* Code Here */}

      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <Typography variant="h5" gutterBottom color="primary">
            ISAR DASHBOARD
          </Typography>
          <ISARDashboardHSU />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Typography variant="h5" gutterBottom color="primary">
            PROFILE OF HEALTH SCIENCE UNIVERSITY
          </Typography>
          <ProfileOfHSU />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Typography variant="h5" gutterBottom color="primary">
            EXECUTIVE SUMMARY
          </Typography>
          <ExecutiveSummaryHSU />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Typography variant="h5" gutterBottom color="primary">
            EXTENDED PROFILE
          </Typography>
          <ExtendedProfileHSU />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Typography variant="h5" gutterBottom color="primary">
            QAF
          </Typography>
          <QAFHSU />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Typography variant="h5" gutterBottom color="primary">
            STUDENT SURVEY
          </Typography>
          <StudentDetailsHSU />
        </Grid>
      </Grid>

      {/* <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <Typography variant="h5" gutterBottom color="primary">
            ISAR DASHBOARD
          </Typography>
        </Grid> 
        <Grid size={{ xs: 12 }}>
          <Typography variant="h5" gutterBottom color="primary">
            PROFILE OF LEGAL EDUCATION UNIVERSITY
          </Typography>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Typography variant="h5" gutterBottom color="primary">
            EXECUTIVE SUMMARY
          </Typography>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Typography variant="h5" gutterBottom color="primary">
            EXTENDED PROFILE
          </Typography>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Typography variant="h5" gutterBottom color="primary">
            QAF
          </Typography>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Typography variant="h5" gutterBottom color="primary">
            STUDENT SURVEY
          </Typography>
        </Grid>
      </Grid> */}
    </Box>
  );
}
