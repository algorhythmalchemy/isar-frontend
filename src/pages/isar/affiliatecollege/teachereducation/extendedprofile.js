import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileTEAFC from "@/container/IsarPages/AffiliateCollege/TeacherEducation/ExtendedProfile/ExtendedProfileTEAFC";

export default function ExtendedProfileTeacherEducationAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Teacher Education Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Extended Profile | Teacher Education Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Teacher Education Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Teacher Education Affiliate College | NAAC"
        />
      </Head>
      <ExtendedProfileTEAFC />
    </Box>
  );
}
