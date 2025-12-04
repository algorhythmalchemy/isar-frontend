import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFLEAFC from "@/container/IsarPages/AffiliateCollege/LegalEducation/QualityAttributeFramework/QAFLEAFC";

export default function QAFLegalEducationAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Legal Education Affiliate College | NAAC</title>
        <meta
          name="description"
          content="QAF | Legal Education Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Legal Education Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Legal Education Affiliate College | NAAC"
        />
      </Head>
      <QAFLEAFC />
    </Box>
  );
}
