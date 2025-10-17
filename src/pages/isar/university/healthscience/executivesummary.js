import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryHSU from "@/container/IsarPages/University/HealthScience/ExecutiveSummary/ExecutiveSummaryHSU";

export default function ExecutiveSummaryHealthScienceUniversity() {
  return (
    <Box>
      <Head>
        <title>Executive Summary | Health Science University | NAAC</title>
        <meta
          name="description"
          content="Executive Summary | Health Science University | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Health Science University | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Health Science University | NAAC"
        />
      </Head>
      <ExecutiveSummaryHSU />
    </Box>
  );
}
