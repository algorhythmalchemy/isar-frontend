import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileAFC from "@/container/IsarPages/NewColleges/ISARCommunityEngagementServiceAffiliatedCollege/ExtendedProfile/ExtendedProfileAFC";

export default function ExtendedProfileAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Community Engagement Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="NAAC Extended Profile | Community Engagement Affiliate College"
        />
        <meta
          property="og:title"
          content="Extended Profile | Community Engagement Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile | Community Engagement Affiliate College"
        />
      </Head>
      <ExtendedProfileAFC />
    </Box>
  );
}
