import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardLEU from "@/container/IsarPages/ISARLegalEducationUniversity/ISARDashboard/ISARDashboardLEU";

export default function ISARDashboardLEUniversity() {
  return (
    <Box>
      <Head>
        <title>ISAR Dashboard | Legal Education University | NAAC</title>
        <meta
          name="description"
          content="NAAC ISAR Dashboard | Legal Education University"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Legal Education University"
        />
        <meta
          property="og:description"
          content="NAAC ISAR Dashboard | Legal Education University"
        />
      </Head>
      <ISARDashboardLEU />
    </Box>
  );
}
