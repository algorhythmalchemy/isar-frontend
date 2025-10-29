import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryRARATC from "@/container/IsarPages/AutonomousCollege/RuralAndRemote/ExecutiveSummary/ExecutiveSummaryRARATC";

export default function ExecutiveSummaryRuralAndRemoteAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Executive Summary | Rural And Remote Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="Executive Summary | Rural And Remote Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Rural And Remote Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Rural And Remote Autonomous College | NAAC"
        />
      </Head>
      <ExecutiveSummaryRARATC />
    </Box>
  );
}
