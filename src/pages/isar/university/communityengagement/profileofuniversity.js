import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfCEU from "@/container/IsarPages/University/CommunityEngagement/ProfileOfUniversity/ProfileOfCEU";

export default function ProfileOfCommunityEngagementUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Profile of Uinversity | Community Engagement and Service University |
          NAAC
        </title>
        <meta
          name="description"
          content="Profile of Uinversity | Community Engagement and Service University | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of Uinversity | Community Engagement and Service University | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of Uinversity | Community Engagement and Service University | NAAC"
        />
      </Head>
      <ProfileOfCEU />
    </Box>
  );
}
