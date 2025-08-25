import React from "react";
import { Box, Typography } from "@mui/material";
import Head from "next/head";
import CategoryManagementFromAdmin from "@/container/Admin/category/category";

export default function Category() {
  return (
    <Box>
      <Head>
        <title>NAAC</title>
        <meta name="description" content="NAAC" />
        <meta property="og:title" content="NAAC" />
        <meta property="og:description" content="NAAC" />
      </Head>

      <CategoryManagementFromAdmin />
    </Box>
  );
}
