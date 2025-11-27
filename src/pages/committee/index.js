import Committee from "@/container/Admin/Committee";
import Box from "@mui/material/Box";
import Head from "next/head";
import React from "react";

export default function CommitteeDetails() {
  return (
    <Box>
      <Head>
        <title>Committee</title>
      </Head>
      <Committee />
    </Box>
  );
}
