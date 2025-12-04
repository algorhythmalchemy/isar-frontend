import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFMDAFC from "@/container/IsarPages/AffiliateCollege/MultiDisciplinaryEducationResearchIntensive/QualityAttributeFramework/QAFMDAFC";

export default function QAFMultidisciplinaryEducationAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          QAF | Multi disciplinary Education and Research Intensive Affiliate
          College | NAAC
        </title>
        <meta
          name="description"
          content="QAF | Multi disciplinary Education and Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Multi disciplinary Education and Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Multi disciplinary Education and Research Intensive Affiliate College | NAAC"
        />
      </Head>
      <QAFMDAFC />
    </Box>
  );
}
