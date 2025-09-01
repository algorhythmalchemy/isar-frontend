import Assessors from "@/container/Admin/Assessor";
import Box from "@mui/material/Box";
import Head from "next/head";
import React from "react";

export default function AssessorDetails() {
  return (
    <Box>
      <Head>
        <title>Assessors</title>
      </Head>
      <Assessors />
    </Box>
  );
}
