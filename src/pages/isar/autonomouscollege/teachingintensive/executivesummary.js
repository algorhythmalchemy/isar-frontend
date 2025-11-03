import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryTEIATC from "@/container/IsarPages/AutonomousCollege/TeachingIntensive/ExecutiveSummary/ExecutiveSummaryTEIATC";

export default function ExecutiveSummaryTeachingIntensiveAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Executive Summary | Teaching Intensive Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="Executive Summary | Teaching Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Teaching Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Teaching Intensive Autonomous College | NAAC"
        />
      </Head>
      <ExecutiveSummaryTEIATC />
    </Box>
  );
}
