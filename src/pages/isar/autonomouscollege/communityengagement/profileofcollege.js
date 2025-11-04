import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfCEATC from "@/container/IsarPages/AutonomousCollege/CommunityEngagement/ProfileOfAutonomousCollege/ProfileOfCEATC";

export default function ProfileOfCommunityEngagementAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Profile of College | Community Engagement and Service Autonomous
          College | NAAC
        </title>
        <meta
          name="description"
          content="Profile of College | Community Engagement and Service Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of College | Community Engagement and Service Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of College | Community Engagement and Service Autonomous College | NAAC"
        />
      </Head>
      <ProfileOfCEATC />
    </Box>
  );
}
