import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";
import QAFCEU from "@/container/IsarPages/CommunityEngagementUniversity/QualityAttributeFramework";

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
      <QAFCEU />
    </Box>
  );
}
