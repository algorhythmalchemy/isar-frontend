import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsSKU from "@/container/IsarPages/University/SkillIntensive/StudentDetails/StudentDetailsSKU";

export default function StudentDetailsSkillIntensiveUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Skill Intensive University |
          NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Skill Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Skill Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Skill Intensive University | NAAC"
        />
      </Head>
      <StudentDetailsSKU />
    </Box>
  );
}
