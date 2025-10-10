import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfHSAFC from "@/container/IsarPages/ISARAffiliateCollege/HealthScience/ProfileOfAffiliateCollege/ProfileOfHSAFC";

export default function ProfileOfHealthScienceAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Profile of College | Health Science Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Profile of College | Health Science Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of College | Health Science Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of College | Health Science Affiliate College | NAAC"
        />
      </Head>
      <ProfileOfHSAFC />
    </Box>
  );
}
