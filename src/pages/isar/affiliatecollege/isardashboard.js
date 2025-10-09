import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardAFC from "@/container/IsarPages/ISARAffiliateCollege/General/ISARDashboard/ISARDashboardAFC";

export default function ISARDashboardAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>ISAR Dashboard | Affiliate College | NAAC</title>
        <meta
          name="description"
          content="ISAR Dashboard | Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Affiliate College | NAAC"
        />
      </Head>
      <ISARDashboardAFC />
    </Box>
  );
}
