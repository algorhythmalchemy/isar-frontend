import CommitteeList from "@/container/Admin/Committee/CommitteeList";
import Box from "@mui/material/Box";
import Head from "next/head";
import React from "react";

export default function CompletedCommitteeDetails() {
  return (
    <Box>
      <Head>
        <title>Committee</title>
      </Head>
      <CommitteeList />
    </Box>
  );
}
