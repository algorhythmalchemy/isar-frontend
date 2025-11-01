import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryRSU from "@/container/IsarPages/University/ResearchIntensive/ExecutiveSummary/ExecutiveSummaryRSU";

export default function ExecutiveSummaryResearchIntensiveUniversity() {
  return (
    <Box>
      <Head>
        <title>Executive Summary | Research Intensive University | NAAC</title>
        <meta
          name="description"
          content="Executive Summary | Research Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Research Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Research Intensive University | NAAC"
        />
      </Head>
      <ExecutiveSummaryRSU />
    </Box>
  );
}
