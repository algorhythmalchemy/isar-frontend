import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileMDAFC from "@/container/IsarPages/AffiliateCollege/MultiDisciplinaryEducationResearchIntensive/ExtendedProfile/ExtendedProfileMDAFC";

export default function ExtendedProfileMultidisciplinaryEducationAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Multi disciplinary Education and Research Intensive
          Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Extended Profile | Multi disciplinary Education and Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Multi disciplinary Education and Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Multi disciplinary Education and Research Intensive Affiliate College | NAAC"
        />
      </Head>
      <ExtendedProfileMDAFC />
    </Box>
  );
}
