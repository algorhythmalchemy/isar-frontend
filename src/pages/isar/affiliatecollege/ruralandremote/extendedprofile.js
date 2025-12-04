import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileRRLAFC from "@/container/IsarPages/AffiliateCollege/RuralRemoteLocationAffiliatedCollege/ExtendedProfile/ExtendedProfileAFC";

export default function ExtendedProfileRuralAndRemoteAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Rural And Remote Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Extended Profile | Rural And Remote Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Rural And Remote Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Rural And Remote Affiliate College | NAAC"
        />
      </Head>
      <ExtendedProfileRRLAFC />
    </Box>
  );
}
