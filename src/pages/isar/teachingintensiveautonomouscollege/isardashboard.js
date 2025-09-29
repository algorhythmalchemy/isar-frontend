import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardAFC from "@/container/IsarPages/ISARAffiliateCollege/ISARDashboard/ISARDashboardAFC";

export default function ISARDashboardAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          ISAR Dashboard | Teaching Intensive Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="NAAC ISAR Dashboard | Teaching Intensive Autonomous College"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Teaching Intensive Autonomous College"
        />
        <meta
          property="og:description"
          content="NAAC ISAR Dashboard | Teaching Intensive Autonomous College"
        />
      </Head>
      <ISARDashboardAFC />
    </Box>
  );
}
