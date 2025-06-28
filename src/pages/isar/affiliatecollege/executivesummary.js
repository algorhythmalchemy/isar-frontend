import React from "react";
import { Box } from "@mui/material";
import Head from "next/head";
import ExecutiveSummaryAC from "@/container/IsarPages/ISARAffiliateCollege/ExecutiveSummary/ExecutiveSummaryAC";

export default function ExecutiveSummaryAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>Executive Summary Affiliate College | NAAC</title>
        <meta
          name="description"
          content="NAAC Executive Summary Affiliate College"
        />
        <meta
          property="og:title"
          content="Executive Summary Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC Executive Summary Affiliate College"
        />
      </Head>
      <ExecutiveSummaryAC />
    </Box>
  );
}
