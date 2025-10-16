import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardLEAFC from "@/container/IsarPages/AffiliateCollege/LegalEducation/ISARDashboard/ISARDashboardLEAFC";

export default function ISARDashboardLegalEducationAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>ISAR Dashboard | Legal Education Affiliate College | NAAC</title>
        <meta
          name="description"
          content="ISAR Dashboard | Legal Education Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Legal Education Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Legal Education Affiliate College | NAAC"
        />
      </Head>
      <ISARDashboardLEAFC />
    </Box>
  );
}
