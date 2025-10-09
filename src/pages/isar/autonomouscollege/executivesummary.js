import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryATC from "@/container/IsarPages/ISARAutonomousCollege/General/ExecutiveSummary/ExecutiveSummaryATC";

export default function ExecutiveSummaryAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>Executive Summary | Autonomous College | NAAC</title>
        <meta
          name="description"
          content="Executive Summary | Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Autonomous College | NAAC"
        />
      </Head>
      <ExecutiveSummaryATC />
    </Box>
  );
}
