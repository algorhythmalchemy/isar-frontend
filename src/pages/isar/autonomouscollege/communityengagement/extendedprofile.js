import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileCEATC from "@/container/IsarPages/AutonomousCollege/CommunityEngagement/ExtendedProfile/ExtendedProfileCEATC";

export default function ExtendedProfileCommunityEngagementAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Community Engagement and Service Autonomous College
          | NAAC
        </title>
        <meta
          name="description"
          content="Extended Profile | Community Engagement and Service Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Community Engagement and Service Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Community Engagement and Service Autonomous College | NAAC"
        />
      </Head>
      <ExtendedProfileCEATC />
    </Box>
  );
}
