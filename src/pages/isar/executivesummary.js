import React from "react";
import { Box } from "@mui/material";
import Head from "next/head";
import ExecutiveSummaryForm from "@/container/IsarPages/ExecutiveSummaryForm";

export default function ExecutiveSummary() {
  return (
    <Box>
      <Head>
        <title>Executive Summary | NAAC</title>
        <meta name="description" content="NAAC Executive Summary" />
        <meta property="og:title" content="Executive Summary" />
        <meta property="og:description" content="NAAC Executive Summary" />
      </Head>
      <ExecutiveSummaryForm />
    </Box>
  );
}
