import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardMLTU from "@/container/IsarPages/University/Multidiscplinary/ISARDashboard/ISARDashboardMLTU";

export default function ISARDashboardMultidisciplinaryEducationUniversity() {
  return (
    <Box>
      <Head>
        <title>
          ISAR Dashboard | Multi disciplinary Education and Research Intensive
          University | NAAC
        </title>
        <meta
          name="description"
          content="ISAR Dashboard | Multi disciplinary Education and Research Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Multi disciplinary Education and Research Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Multi disciplinary Education and Research Intensive University | NAAC"
        />
      </Head>
      <ISARDashboardMLTU />
    </Box>
  );
}
