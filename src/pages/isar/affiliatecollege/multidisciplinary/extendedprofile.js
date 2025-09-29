import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileAFCMLT from "@/container/IsarPages/NewColleges/ISARMultidisciplinaryAffiliatedCollege/ExtendedProfile/ExtendedProfileAFCMLT";

export default function ExtendedProfileMLTAFC() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Multidisciplinary Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="NAAC Extended Profile | Multidisciplinary Affiliate College"
        />
        <meta
          property="og:title"
          content="Extended Profile | Multidisciplinary Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile | Multidisciplinary Affiliate College"
        />
      </Head>
      <ExtendedProfileAFCMLT />
    </Box>
  );
}
