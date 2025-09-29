import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardAFC from "@/container/IsarPages/ISARAffiliateCollege/ISARDashboard/ISARDashboardAFC";

export default function ISARDashboardAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>ISAR Dashboard | Health Science Affiliate College | NAAC</title>
        <meta
          name="description"
          content="NAAC ISAR Dashboard | Health Science Affiliate College"
          Affiliate
          College
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Health Science Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC ISAR Dashboard | Health Science Affiliate College"
        />
      </Head>
      <ISARDashboardAFC />
    </Box>
  );
}
