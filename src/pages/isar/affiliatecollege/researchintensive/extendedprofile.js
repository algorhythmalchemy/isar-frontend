import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileRIAFC from "@/container/IsarPages/AffiliateCollege/ResearchIntensive/ExtendedProfile/ExtendedProfileRIAFC";

export default function ExtendedProfileResearchIntensiveAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Research Intensive Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Extended Profile | Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Research Intensive Affiliate College | NAAC"
        />
      </Head>
      <ExtendedProfileRIAFC />
    </Box>
  );
}
