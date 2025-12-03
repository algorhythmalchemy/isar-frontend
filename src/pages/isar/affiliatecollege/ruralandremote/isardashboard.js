import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";
import ISARDashboardAFC from "@/container/IsarPages/AffiliateCollege/RuralRemoteLocationAffiliatedCollege/ISARDashboard/ISARDashboardAFC";

export default function ISARDashboardRuralAndRemoteAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          ISAR Dashboard | Rural And Remote Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="ISAR Dashboard | Rural And Remote Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Rural And Remote Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Rural And Remote Affiliate College | NAAC"
        />
      </Head>
      <ISARDashboardAFC />
      {/* <p>ISAR Dashboard | Rural And Remote Affiliate College | NAAC</p> */}
    </Box>
  );
}
