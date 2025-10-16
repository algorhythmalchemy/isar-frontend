import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfTEAFC from "@/container/IsarPages/AffiliateCollege/TeacherEducation/ProfileOfAffiliateCollege/ProfileOfTEAFC";

export default function ProfileOfTeacherEducationAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Profile of College | Teacher Education Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Profile of College | Teacher Education Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of College | Teacher Education Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of College | Teacher Education Affiliate College | NAAC"
        />
      </Head>
      <ProfileOfTEAFC />
    </Box>
  );
}
