import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileHSAFC from "@/container/IsarPages/ISARAffiliateCollege/HealthScience/ExtendedProfile/ExtendedProfileHSAFC";

export default function ExtendedProfileHealthScienceAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Health Science Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Extended Profile | Health Science Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Health Science Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Health Science Affiliate College | NAAC"
        />
      </Head>
      <ExtendedProfileHSAFC />
    </Box>
  );
}
