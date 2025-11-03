import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryRARU from "@/container/IsarPages/University/RuralAndRemote/ExecutiveSummary/ExecutiveSummaryRARU";

export default function ExecutiveSummaryRuralAndRemoteUniversity() {
  return (
    <Box>
      <Head>
        <title>Executive Summary | Rural And Remote University | NAAC</title>
        <meta
          name="description"
          content="Executive Summary | Rural And Remote University | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Rural And Remote University | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Rural And Remote University | NAAC"
        />
      </Head>
      <ExecutiveSummaryRARU />
    </Box>
  );
}
