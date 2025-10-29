import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileTEIAFC from "@/container/IsarPages/AffiliateCollege/TeachingIntensive/ExtendedProfile/ExtendedProfileTEIAFC";

export default function ExtendedProfileTeachingIntensiveAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Teaching Intensive Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Extended Profile | Teaching Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Teaching Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Teaching Intensive Affiliate College | NAAC"
        />
      </Head>
      <ExtendedProfileTEIAFC />
    </Box>
  );
}
