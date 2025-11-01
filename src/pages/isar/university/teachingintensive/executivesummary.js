import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryTEIU from "@/container/IsarPages/University/TeachingIntensive/ExecutiveSummary/ExecutiveSummaryTEIU";

export default function ExecutiveSummaryTeachingIntensiveUniversity() {
  return (
    <Box>
      <Head>
        <title>Executive Summary | Teaching Intensive University | NAAC</title>
        <meta
          name="description"
          content="Executive Summary | Teaching Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Teaching Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Teaching Intensive University | NAAC"
        />
      </Head>
      <ExecutiveSummaryTEIU />
    </Box>
  );
}
