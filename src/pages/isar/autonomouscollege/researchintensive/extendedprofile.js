import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileRSATC from "@/container/IsarPages/AutonomousCollege/ResearchIntensive/ExtendedProfile/ExtendedProfileRSATC";

export default function ExtendedProfileResearchIntensiveAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Research Intensive Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="Extended Profile | Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Research Intensive Autonomous College | NAAC"
        />
      </Head>
      <ExtendedProfileRSATC />
    </Box>
  );
}
