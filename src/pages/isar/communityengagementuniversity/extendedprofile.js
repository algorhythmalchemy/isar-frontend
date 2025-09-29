import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileCEU from "@/container/IsarPages/CommunityEngagementUniversity/ExtendedProfile/ExtendedProfileCEU";

export default function ExtendedProfileCEUniversity() {
  return (
    <Box>
      <Head>
        <title>Extended Profile | Community Engagement University | NAAC</title>
        <meta
          name="description"
          content="NAAC Extended Profile | Community Engagement University"
        />
        <meta
          property="og:title"
          content="Extended Profile | Community Engagement University"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile | Community Engagement University"
        />
      </Head>
      <ExtendedProfileCEU />
    </Box>
  );
}
