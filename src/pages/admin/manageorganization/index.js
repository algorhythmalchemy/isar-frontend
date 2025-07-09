import ManageOrganization from "@/container/Admin/ManageOrganization/ManageOrganization";
import Box from "@mui/material/Box";
import Head from "next/head";
import React from "react";

export default function Manageorganization() {
  return (
    <Box>
      <Head>
        <title>Admin Manage Organization | NAAC</title>
        <meta name="description" content="NAAC Manage Organization" />
        <meta property="og:title" content="Manage Organization" />
        <meta property="og:description" content="NAAC Manage Organization" />
      </Head>
      <ManageOrganization />
    </Box>
  );
}
