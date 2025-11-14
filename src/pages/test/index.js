import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";
import ButtonWithAlert from "@/components/GlobalAlert/ButtonWithAlert";
import AccordianWithTable from "./AccordianWithTable";

export default function Test() {
  return (
    <Box>
      <Head>
        <title>Test | NAAC</title>
        <meta name="description" content="NAAC Test" />
        <meta property="og:title" content="Test" />
        <meta property="og:description" content="NAAC Test" />
      </Head>
      <AccordianWithTable />
    </Box>
  );
}
