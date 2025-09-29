import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileAFC from "@/container/IsarPages/ISARHealthScienceColleges/ExtendedProfile/ExtendedProfileHFC";

export default function ExtendedProfileAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Health Science Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="NAAC Extended Profile | Health Science Affiliate College"
        />
        <meta
          property="og:title"
          content="Extended Profile | Health Science Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile | Health Science Affiliate College"
        />
      </Head>
      <ExtendedProfileAFC />
    </Box>
  );
}
