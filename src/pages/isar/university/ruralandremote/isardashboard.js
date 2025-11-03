import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardRARU from "@/container/IsarPages/University/RuralAndRemote/ISARDashboard/ISARDashboardRARU";

export default function ISARDashboardRuralAndRemoteUniversity() {
  return (
    <Box>
      <Head>
        <title>ISAR Dashboard | Rural And Remote University | NAAC</title>
        <meta
          name="description"
          content="ISAR Dashboard | Rural And Remote University | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Rural And Remote University | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Rural And Remote University | NAAC"
        />
      </Head>
      <ISARDashboardRARU />
    </Box>
  );
}
