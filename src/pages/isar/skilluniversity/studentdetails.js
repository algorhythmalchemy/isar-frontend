import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsSKU from "@/container/IsarPages/SkillUniversity/StudentDetails/StudentDetailsSKU";

export default function StudentDetailsSkillUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction | Survey Skill University | NAAC
        </title>
        <meta
          name="description"
          content="NAAC Student Details for Satisfaction Survey | Skill University"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Skill University"
        />
        <meta
          property="og:description"
          content="NAAC Student Details for Satisfaction Survey | Skill University"
        />
      </Head>
      <StudentDetailsSKU />
    </Box>
  );
}
