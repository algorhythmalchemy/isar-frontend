import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryU from "@/container/IsarPages/ISARUniversity/ExecutiveSummary/ExecutiveSummaryU";

export default function ExecutiveSummaryUniversity() {
  return (
    <Box>
      <Head>
        <title>Executive Summary | University | NAAC</title>
        <meta
          name="description"
          content="NAAC Executive Summary | University"
        />
        <meta property="og:title" content="Executive Summary |University" />
        <meta
          property="og:description"
          content="NAAC Executive Summary | University"
        />
      </Head>
      <ExecutiveSummaryU />
    </Box>
  );
}
