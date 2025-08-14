import React from "react";
import { Box } from "@mui/material";
import Head from "next/head";
import StudentDetailsCommon from "@/container/IsarPages/StudentDetails/StudentDetailsCommon";
function IsarStudentDetails() {
  return (
    <Box>
      <Head>
        <title>ISAR MODULE | NAAC</title>
        <meta name="description" content="NAAC ISAR MODULE" />
        <meta property="og:title" content="ISAR MODULE" />
        <meta property="og:description" content="NAAC ISAR MODULE" />
      </Head>
      <StudentDetailsCommon />
    </Box>
  );
}

export default IsarStudentDetails;
