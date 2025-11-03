import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsRARU from "@/container/IsarPages/University/RuralAndRemote/StudentDetails/StudentDetailsRARU";

export default function StudentDetailsRuralAndRemoteUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Rural And Remote University
          | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Rural And Remote University | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Rural And Remote University | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Rural And Remote University | NAAC"
        />
      </Head>
      <StudentDetailsRARU />
    </Box>
  );
}
