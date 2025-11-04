import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfCEAFC from "@/container/IsarPages/AffiliateCollege/CommunityEngagement/ProfileOfAffiliateCollege/ProfileOfCEAFC";

export default function ProfileOfCommunityEngagementAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Profile of College | Community Engagement and Service Affiliate
          College | NAAC
        </title>
        <meta
          name="description"
          content="Profile of College | Community Engagement and Service Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of College | Community Engagement and Service Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of College | Community Engagement and Service Affiliate College | NAAC"
        />
      </Head>
      <ProfileOfCEAFC />
    </Box>
  );
}
