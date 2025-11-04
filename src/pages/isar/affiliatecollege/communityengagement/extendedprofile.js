import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileCEAFC from "@/container/IsarPages/AffiliateCollege/CommunityEngagement/ExtendedProfile/ExtendedProfileCEAFC";

export default function ExtendedProfileCommunityEngagementAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Community Engagement and Service Affiliate College
          | NAAC
        </title>
        <meta
          name="description"
          content="Extended Profile | Community Engagement and Service Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Community Engagement and Service Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Community Engagement and Service Affiliate College | NAAC"
        />
      </Head>
      <ExtendedProfileCEAFC />
    </Box>
  );
}
