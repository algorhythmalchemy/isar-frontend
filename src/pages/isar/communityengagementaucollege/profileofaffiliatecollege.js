import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfAFC from "@/container/IsarPages/NewColleges/ISARCommunityEngagementServiceAffiliatedCollege/ProfileOfAffiliateCollege/ProfileOfAFC";

export default function ProfileOfAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Profile of College | Community Engagement Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="NAAC Profile of College | Community Engagement Autonomous College"
        />
        <meta
          property="og:title"
          content="Profile of College | Community Engagement Autonomous College"
        />
        <meta
          property="og:description"
          content="NAAC Profile of College | Community Engagement Autonomous College"
        />
      </Head>
      <ProfileOfAFC />
    </Box>
  );
}
