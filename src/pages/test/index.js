import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QMultidisciplinaryUniversity from "@/container/IsarPages/MultidisciplinaryUniversity/QualityAttributeFramework/QMultidisciplinaryUniversity";
// import QAFRI from "@/container/IsarPages/ISARResearchIntensive/QualityAttributeFramework/QAF/QAFRI";

export default function Test() {
  return (
    <Box>
      <Head>
        <title>Test | NAAC</title>
        <meta name="description" content="NAAC Test" />
        <meta property="og:title" content="Test" />
        <meta property="og:description" content="NAAC Test" />
      </Head>
      {/* Start Code From Here */}
      {/* <QAFRI /> */}
      {/* <QTeachingIntensiveUniversity /> */}
      <QMultidisciplinaryUniversity />
    </Box>
  );
}
