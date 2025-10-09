import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileAFC from "@/container/IsarPages/ISARAffiliateCollege/General/ExtendedProfile/ExtendedProfileAFC";

export default function ExtendedProfileAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>Extended Profile | Affiliate College | NAAC</title>
        <meta
          name="description"
          content="Extended Profile | Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Affiliate College | NAAC"
        />
      </Head>
      <ExtendedProfileAFC />
    </Box>
  );
}
