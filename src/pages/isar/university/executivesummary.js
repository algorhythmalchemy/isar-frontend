import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryU from "@/container/IsarPages/ISARUniversity/General/ExecutiveSummary/ExecutiveSummaryU";

export default function ExecutiveSummaryUniversity() {
  return (
    <Box>
      <Head>
        <title>Executive Summary | University | NAAC</title>
        <meta
          name="description"
          content="Executive Summary | University | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | University | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | University | NAAC"
        />
      </Head>
      <ExecutiveSummaryU />
    </Box>
  );
}
