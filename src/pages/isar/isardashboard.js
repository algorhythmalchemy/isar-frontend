import React from "react";
import { Box } from "@mui/material";
import Head from "next/head";
import IsarDashboardPage from "@/container/IsarPages/IsarDashboardPage";

export default function ISARDashboard() {
  return (
    <Box>
      <Head>
        <title>ISAR Dashboard | NAAC</title>
        <meta name="description" content="NAAC ISAR Dashboard" />
        <meta property="og:title" content="ISAR Dashboard" />
        <meta property="og:description" content="NAAC ISAR Dashboard" />
      </Head>
      <IsarDashboardPage />
    </Box>
  );
}
