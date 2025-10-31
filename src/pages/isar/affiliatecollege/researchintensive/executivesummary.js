import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";
import ExecutiveSummaryRIAFC from "@/container/IsarPages/AffiliateCollege/ResearchIntensiveAFC/ExecutiveSummary/ExecutiveSummaryRIAFC";

export default function ExecutiveSummaryRuralAndRemoteAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Executive Summary | Research Intensive Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Executive Summary | Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Research Intensive Affiliate College | NAAC"
        />
      </Head>
      <ExecutiveSummaryRIAFC />
    </Box>
  );
}
