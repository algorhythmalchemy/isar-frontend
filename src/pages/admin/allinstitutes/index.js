// import ManageOrganization from "@/container/Admin/ManageOrganization/ManageOrganization";
// import AllInstitutes from "@/container/Admin/AllInstitutes";
import AllInstitutes from "@/container/Admin/allinstitutes";
import Box from "@mui/material/Box";
import Head from "next/head";
import React from "react";

export default function Manageorganization() {
  return (
    <Box>
      <Head>
        <title>All nstitutes | NAAC</title>
        <meta name="description" content="All nstitutes" />
        <meta property="og:title" content="All nstitutes" />
        <meta property="og:description" content="All nstitutes" />
      </Head>
      <AllInstitutes />
    </Box>
  );
}
