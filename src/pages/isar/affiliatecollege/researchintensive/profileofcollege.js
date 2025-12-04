import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfAFC from "../../../../container/IsarPages/AffiliateCollege/ResearchIntensive/ProfileOfAffiliateCollege/ProfileOfAFC";

export default function ProfileOfResearchIntensiveAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Profile of College | Research Intensive Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Profile of College | Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of College | Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of College | Research Intensive Affiliate College | NAAC"
        />
      </Head>
      <ProfileOfAFC />
    </Box>
  );
}
