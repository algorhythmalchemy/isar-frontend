import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileCEU from "@/container/IsarPages/University/CommunityEngagement/ExtendedProfile/ExtendedProfileCEU";

export default function ExtendedProfileCommunityEngagementUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Community Engagement and Service University | NAAC
        </title>
        <meta
          name="description"
          content="Extended Profile | Community Engagement and Service University | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Community Engagement and Service University | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Community Engagement and Service University | NAAC"
        />
      </Head>
      <ExtendedProfileCEU />
    </Box>
  );
}
