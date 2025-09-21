import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileRI from "@/container/IsarPages/ISARResearchIntensiveUniversity/ExtendedProfile/ExtendedProfileRI";

export default function ExtendedProfileRARUniversity() {
  return (
    <Box>
      <Head>
        <title>Extended Profile Rural & Remote University | NAAC</title>
        <meta
          name="description"
          content="NAAC Extended Profile Rural & Remote University"
        />
        <meta
          property="og:title"
          content="Extended Profile Rural & Remote University"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile Rural & Remote University"
        />
      </Head>
      <ExtendedProfileRI />
    </Box>
  );
}
