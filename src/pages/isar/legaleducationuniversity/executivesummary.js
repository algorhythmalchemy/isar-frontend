import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryLEU from "@/container/IsarPages/ISARLegalEducationUniversity/ExecutiveSummary/ExecutiveSummaryLEU";

export default function ExecutiveSummaryLEUniversity() {
  return (
    <Box>
      <Head>
        <title>Executive Summary | Legal Education University | NAAC</title>
        <meta
          name="description"
          content="NAAC Executive Summary | Legal Education University"
        />
        <meta
          property="og:title"
          content="Executive Summary | Legal Education University"
        />
        <meta
          property="og:description"
          content="NAAC Executive Summary | Legal Education University"
        />
      </Head>
      <ExecutiveSummaryLEU />
    </Box>
  );
}
