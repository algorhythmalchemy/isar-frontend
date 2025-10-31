import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryRSATC from "@/container/IsarPages/AutonomousCollege/ResearchIntensive/ExecutiveSummary/ExecutiveSummaryRSATC";

export default function ExecutiveSummaryRuralAndRemoteAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Executive Summary | Research Intensive Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="Executive Summary | Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Research Intensive Autonomous College | NAAC"
        />
      </Head>
      <ExecutiveSummaryRSATC />
    </Box>
  );
}
