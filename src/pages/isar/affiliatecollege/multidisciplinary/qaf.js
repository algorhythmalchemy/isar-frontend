import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFAFCMLT from "@/container/IsarPages/NewColleges/ISARMultidisciplinaryAffiliatedCollege/QualityAttributeFramework/QAFAFCMLT";

export default function QAFMLTAFC() {
  return (
    <Box>
      <Head>
        <title>QAF | Multidisciplinary Affiliate College | NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Multidisciplinary Affiliate College"
        />
        <meta
          property="og:title"
          content="QAF | Multidisciplinary Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC QAF | Multidisciplinary Affiliate College"
        />
      </Head>
      <QAFAFCMLT />
    </Box>
  );
}
