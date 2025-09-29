import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QTIAFC from "@/container/IsarPages/NewColleges/ISARTeachingIntensiveAffiliatedCollege/QualityAttributeFramework/QTIAFC";

export default function QAFAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Teaching Intensive Affiliate College | NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Teaching Intensive Affiliate College"
        />
        <meta
          property="og:title"
          content="QAF | Teaching Intensive Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC QAF | Teaching Intensive Affiliate College"
        />
      </Head>
      <QTIAFC />
    </Box>
  );
}
