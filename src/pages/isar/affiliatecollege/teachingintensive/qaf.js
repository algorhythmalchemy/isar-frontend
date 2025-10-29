import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFTEIAFC from "@/container/IsarPages/AffiliateCollege/TeachingIntensive/QualityAttributeFramework/QAFTEIAFC";

export default function QAFTeachingIntensiveAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Teaching Intensive Affiliate College | NAAC</title>
        <meta
          name="description"
          content="QAF | Teaching Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Teaching Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Teaching Intensive Affiliate College | NAAC"
        />
      </Head>
      <QAFTEIAFC />
    </Box>
  );
}
