import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileRI from "@/container/IsarPages/ISARResearchIntensiveUniversity/ExtendedProfile/ExtendedProfileRI";

export default function ExtendedProfileRIUniversity() {
  return (
    <Box>
      <Head>
        <title>Extended Profile | Research Intensive University | NAAC</title>
        <meta
          name="description"
          content="NAAC Extended Profile | Research Intensive University"
        />
        <meta
          property="og:title"
          content="Extended Profile | Research Intensive University"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile | Research Intensive University"
        />
      </Head>
      <ExtendedProfileRI />
    </Box>
  );
}
