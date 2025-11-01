import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileRSU from "@/container/IsarPages/University/ResearchIntensive/ExtendedProfile/ExtendedProfileRSU";

export default function ExtendedProfileResearchIntensiveUniversity() {
  return (
    <Box>
      <Head>
        <title>Extended Profile | Research Intensive University | NAAC</title>
        <meta
          name="description"
          content="Extended Profile | Research Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Research Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Research Intensive University | NAAC"
        />
      </Head>
      <ExtendedProfileRSU />
    </Box>
  );
}
