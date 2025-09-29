import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileAFCRAR from "@/container/IsarPages/NewColleges/ISARRuralRemoteLocationAffiliatedCollege/ExtendedProfile/ExtendedProfileAFCRAR";

export default function ExtendedProfileRARAFC() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Rural & Remote Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="NAAC Extended Profile | Rural & Remote Affiliate College"
        />
        <meta
          property="og:title"
          content="Extended Profile | Rural & Remote Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile | Rural & Remote Affiliate College"
        />
      </Head>
      {/* <p>Extended Profile | Rural & Remote Affiliate College</p> */}
      <ExtendedProfileAFCRAR />
    </Box>
  );
}
