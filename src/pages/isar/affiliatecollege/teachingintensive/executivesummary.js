import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryTEIAFC from "@/container/IsarPages/AffiliateCollege/TeachingIntensive/ExecutiveSummary/ExecutiveSummaryTEIAFC";

export default function ExecutiveSummaryTeachingIntensiveAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Executive Summary | Teaching Intensive Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Executive Summary | Teaching Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Teaching Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Teaching Intensive Affiliate College | NAAC"
        />
      </Head>
      <ExecutiveSummaryTEIAFC />
    </Box>
  );
}
