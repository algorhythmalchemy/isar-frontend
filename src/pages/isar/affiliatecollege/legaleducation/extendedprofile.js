import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileLEAFC from "@/container/IsarPages/AffiliateCollege/LegalEducation/ExtendedProfile/ExtendedProfileLEAFC";

export default function ExtendedProfileLegalEducationAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Legal Education Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Extended Profile | Legal Education Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Legal Education Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Legal Education Affiliate College | NAAC"
        />
      </Head>
      <ExtendedProfileLEAFC />
    </Box>
  );
}
