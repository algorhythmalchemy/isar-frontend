import React from "react";
import { Box } from "@mui/material";
import Head from "next/head";
import ExtendedProfileATC from "@/container/IsarPages/NewColleges/ISARCommunityEngagementServiceAutonomousCollege/ExtendedProfile/ExtendedProfileATC";

export default function ExtendedProfileAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>Extended Profile Affiliate College | NAAC</title>
        <meta
          name="description"
          content="NAAC Extended Profile Affiliate College"
        />
        <meta
          property="og:title"
          content="Extended Profile Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile Affiliate College"
        />
      </Head>
      <ExtendedProfileATC />
    </Box>
  );
}
