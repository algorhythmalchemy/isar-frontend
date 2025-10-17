import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardLEU from "@/container/IsarPages/University/LegalEducation/ISARDashboard/ISARDashboardLEU";

export default function ISARDashboardLegalEducationUniversity() {
  return (
    <Box>
      <Head>
        <title>ISAR Dashboard | Legal Education University | NAAC</title>
        <meta
          name="description"
          content="ISAR Dashboard | Legal Education University | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Legal Education University | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Legal Education University | NAAC"
        />
      </Head>
      <ISARDashboardLEU />
    </Box>
  );
}
