import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFRARU from "@/container/IsarPages/University/RuralAndRemote/QualityAttributeFramework/QAFRARU";

export default function QAFRuralAndRemoteUniversity() {
  return (
    <Box>
      <Head>
        <title>QAF | Rural And Remote University | NAAC</title>
        <meta
          name="description"
          content="QAF | Rural And Remote University | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Rural And Remote University | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Rural And Remote University | NAAC"
        />
      </Head>
      <QAFRARU />
    </Box>
  );
}
