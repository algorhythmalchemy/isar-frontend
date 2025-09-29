import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileAFC from "@/container/IsarPages/ISARTeacherEducationColleges/ExtendedProfile/ExtendedProfileTEC";

export default function ExtendedProfileAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Teacher Education Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="NAAC Extended Profile | Teacher Education Affiliate College"
        />
        <meta
          property="og:title"
          content="Extended Profile | Teacher Education Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile | Teacher Education Affiliate College"
        />
      </Head>
      <ExtendedProfileAFC />
    </Box>
  );
}
