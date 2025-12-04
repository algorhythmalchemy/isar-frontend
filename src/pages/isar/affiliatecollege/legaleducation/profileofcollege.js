import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfLEAFC from "@/container/IsarPages/AffiliateCollege/LegalEducation/ProfileOfAffiliateCollege/ProfileOfLEAFC";

export default function ProfileOfLegalEducationAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Profile of College | Legal Education Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Profile of College | Legal Education Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of College | Legal Education Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of College | Legal Education Affiliate College | NAAC"
        />
      </Head>
      <ProfileOfLEAFC />
    </Box>
  );
}
