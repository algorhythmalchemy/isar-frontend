import React from "react";
import { Box, Typography } from "@mui/material";
import Head from "next/head";
import RolesManagementFromAdmin from "@/container/Admin/Roles/roles";

export default function Roles() {
  return (
    <Box>
      <Head>
        <title>NAAC</title>
        <meta name="description" content="NAAC" />
        <meta property="og:title" content="NAAC" />
        <meta property="og:description" content="NAAC" />
      </Head>

      <RolesManagementFromAdmin />
    </Box>
  );
}
