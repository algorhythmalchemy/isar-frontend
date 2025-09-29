import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileATC from "@/container/IsarPages/NewColleges/ISARCommunityEngagementServiceAutonomousCollege/ExtendedProfile/ExtendedProfileATC";

export default function ExtendedProfileAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Community Engagement Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="NAAC Extended Profile | Community Engagement Autonomous College"
        />
        <meta
          property="og:title"
          content="Extended Profile | Community Engagement Autonomous College"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile | Community Engagement Autonomous College"
        />
      </Head>
      <ExtendedProfileATC />
    </Box>
  );
}
