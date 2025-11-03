import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardMLTATC from "@/container/IsarPages/AutonomousCollege/MultidisciplinaryEducation/ISARDashboard/ISARDashboardMLTATC";

export default function ISARDashboardMultidisciplinaryEducationAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          ISAR Dashboard | Multi disciplinary Education and Research Intensive
          Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="ISAR Dashboard | Multi disciplinary Education and Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Multi disciplinary Education and Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Multi disciplinary Education and Research Intensive Autonomous College | NAAC"
        />
      </Head>
      <ISARDashboardMLTATC />
    </Box>
  );
}
