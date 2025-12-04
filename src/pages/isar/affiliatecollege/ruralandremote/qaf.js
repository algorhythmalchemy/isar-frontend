import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFRRLAFC from "@/container/IsarPages/AffiliateCollege/RuralRemoteLocationAffiliatedCollege/QualityAttributeFramework/QAFRRLAFC";

export default function QAFRuralAndRemoteAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Rural And Remote Affiliate College | NAAC</title>
        <meta
          name="description"
          content="QAF | Rural And Remote Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Rural And Remote Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Rural And Remote Affiliate College | NAAC"
        />
      </Head>
      <QAFRRLAFC />
    </Box>
  );
}
