import React from "react";
import { Box } from "@mui/material";
import Head from "next/head";
import ISARDashboardAFC from "@/container/IsarPages/ISARAffiliateCollege/ISARDashboard/ISARDashboardAFC";

export default function ISARDashboardAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>ISAR Dashboard Affiliate College | NAAC</title>
        <meta
          name="description"
          content="NAAC ISAR Dashboard Affiliate College"
          Affiliate
          College
        />
        <meta property="og:title" content="ISAR Dashboard" Affiliate College />
        <meta
          property="og:description"
          content="NAAC ISAR Dashboard Affiliate College"
          Affiliate
          College
        />
      </Head>
      <ISARDashboardAFC />
    </Box>
  );
}
