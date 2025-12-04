import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfAFC from "../../../../container/IsarPages/AffiliateCollege/RuralRemoteLocationAffiliatedCollege/ProfileOfAffiliateCollege/ProfileOfAFC";

export default function ProfileOfRuralAndRemoteAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Profile of College | Rural And Remote Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Profile of College | Rural And Remote Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of College | Rural And Remote Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of College | Rural And Remote Affiliate College | NAAC"
        />
      </Head>
      <ProfileOfAFC />
    </Box>
  );
}
