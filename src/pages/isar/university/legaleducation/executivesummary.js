import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryLEU from "@/container/IsarPages/University/LegalEducation/ExecutiveSummary/ExecutiveSummaryLEU";

export default function ExecutiveSummaryLegalEducationUniversity() {
  return (
    <Box>
      <Head>
        <title>Executive Summary | Legal Education University | NAAC</title>
        <meta
          name="description"
          content="Executive Summary | Legal Education University | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Legal Education University | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Legal Education University | NAAC"
        />
      </Head>
      <ExecutiveSummaryLEU />
    </Box>
  );
}
