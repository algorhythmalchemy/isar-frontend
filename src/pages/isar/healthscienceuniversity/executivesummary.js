import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryHSU from "@/container/IsarPages/ISARHealthScienceUniversity/ExecutiveSummary/ExecutiveSummaryHSU";

export default function ExecutiveSummaryHSUniversity() {
  return (
    <Box>
      <Head>
        <title>Executive Summary | Health Science University | NAAC</title>
        <meta
          name="description"
          content="NAAC Executive Summary | Health Science University"
        />
        <meta
          property="og:title"
          content="Executive Summary | Health Science University"
        />
        <meta
          property="og:description"
          content="NAAC Executive Summary | Health Science University"
        />
      </Head>
      <ExecutiveSummaryHSU />
    </Box>
  );
}
