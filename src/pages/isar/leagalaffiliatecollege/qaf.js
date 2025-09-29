import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFLAFC from "@/container/IsarPages/NewColleges/ISARLegalAffiliatedCollege/QualityAttributeFramework/QAFLAFC";

export default function QAFAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Legal Education Affiliate College| NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Legal Education Affiliate College"
        />
        <meta
          property="og:title"
          content="QAF | Legal Education Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC QAF | Legal Education Affiliate College"
        />
      </Head>
      <QAFLAFC />
    </Box>
  );
}
