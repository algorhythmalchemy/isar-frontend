import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileAFCRI from "@/container/IsarPages/NewColleges/ISARResearchAffiliatedCollege/ExtendedProfile/ExtendedProfileAFCRI";

export default function ExtendedProfileRIAFC() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Research Intensive Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="NAAC Extended Profile | Research Intensive Affiliate College"
        />
        <meta
          property="og:title"
          content="Extended Profile | Research Intensive Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile | Research Intensive Affiliate College"
        />
      </Head>
      <ExtendedProfileAFCRI />
    </Box>
  );
}
