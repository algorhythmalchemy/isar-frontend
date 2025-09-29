import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfAFC from "@/container/IsarPages/ISARAffiliateCollege/ProfileOfAffiliateCollege/ProfileOfAFC";

export default function ProfileOfAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Profile of College | Community Engagement Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="NAAC Profile of College | Community Engagement Affiliate College"
        />
        <meta
          property="og:title"
          content="Profile ofCollege | Community Engagement Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC Profile of College | Community Engagement Affiliate College"
        />
      </Head>
      <ProfileOfAFC />
    </Box>
  );
}
